import { describe, expect, it } from "vitest";
import { buildDatabaseSeed } from "./build-database-seed";
import { createSampleLegacyBackup } from "./sample-legacy-backup";

const seed = buildDatabaseSeed(createSampleLegacyBackup(), "2026-12-09");
const { sql } = seed;

/** Líneas de un INSERT, para revisar una tabla a la vez. */
function rowsOfSql(text: string, table: string) {
	const start = text.indexOf(`INSERT INTO ${table} `);
	if (start < 0) return [];
	const end = text.indexOf(";\n", start);
	return text.slice(start, end).split("\n").slice(1);
}

const rowsOf = (table: string) => rowsOfSql(sql, table);

describe("script SQL para la base de datos", () => {
	it("va en una transacción y avisa que se carga después del esquema", () => {
		expect(sql).toContain("START TRANSACTION;");
		expect(sql.trimEnd().endsWith("COMMIT;")).toBe(true);
		expect(sql).toContain("Cargar DESPUÉS de esquema_alsa_medic.sql");
		expect(sql).toContain("Generado el 2026-12-09");
	});

	it("actualiza la configuración y los consecutivos", () => {
		expect(sql).toContain("UPDATE configuracion SET negocio = 'CLINICA DEMO', lema = 'Insumos de prueba', moneda = 'MXN' WHERE id = 1;");
		expect(rowsOf("consecutivos")).toContain("  ('sale', 2),");
	});

	it("solo agrega las categorías que el esquema no trae", () => {
		expect(rowsOf("categorias").join("\n")).toBe("  ('egreso', 'Pago de crédito')");
	});

	it("no repite categorías que solo cambian en mayúsculas o acentos", () => {
		const backup = createSampleLegacyBackup();
		backup.meta.expenseCats = ["nomina", "SERVICIOS", "Gasolina", "gasolina"];
		backup.txns[4].category = "NÓMINA";
		const rows = rowsOfSql(buildDatabaseSeed(backup, "2026-12-09").sql, "categorias");

		expect(rows.filter((row) => row.toLowerCase().includes("gasolina"))).toHaveLength(1);
		expect(rows.join("\n")).not.toMatch(/n[oó]mina/i);
		expect(rows.join("\n")).not.toMatch(/servicios/i);
	});

	it("escapa las comillas y no deja barras invertidas", () => {
		const backup = createSampleLegacyBackup();
		backup.clients[0].name = "D'Angelo";
		backup.clients[0].notes = "ruta C:\\datos";
		const escaped = buildDatabaseSeed(backup, "2026-12-09").sql;

		expect(escaped).toContain("'D''Angelo'");
		expect(escaped).not.toContain("\\");
	});

	it("deja NULL lo que está vacío y respeta la fecha de creación", () => {
		expect(rowsOf("clientes")[0]).toContain("'c1', 'CLI-001', 'DR. PRUEBA', NULL, '55 0000 0000', NULL, NULL, 'Calle 1'");
		expect(rowsOf("proyectos")[0]).toContain("'2026-07-01', NULL, NULL, '2026-07-01 00:00:00.000'");
	});

	it("enlaza cada venta con la cotización de la que nació", () => {
		const [first, second] = rowsOf("ventas");

		expect(first).toContain("'sale1', 'VTA-0001', 'c1', 'p1', '2026-08-10', 'COT-001-01', NULL, 'q1'");
		expect(second).toContain("'sale2', 'VTA-0002', 'c2', NULL, '2026-08-20', NULL, NULL, NULL");
		expect(rowsOf("venta_abonos")).toHaveLength(3);
	});

	it("guarda la compra con sus tasas y su detalle", () => {
		expect(rowsOf("proveedor_movimientos")[0]).toContain("'sm1', 's1', 'p1', 'compra', '2026-08-05', 'Guantes', NULL, FALSE, 1000.0000, 0.0000, 0.0000, 160.0016");
		expect(rowsOf("proveedor_movimientos")[1]).toContain("TRUE");
		expect(rowsOf("compra_partidas")).toEqual(["  ('sm1', 1, 'pr1', 'Guantes', 10.00, 100.0000)"]);
	});

	it("guarda el crédito con su total y sus pagos", () => {
		expect(rowsOf("creditos")[0]).toContain("'cr1', 'CRED-001', 'BANCO DEMO', 2000.0000, 'importe', 0.0000, 2400.0000, 4, '2026-09-01'");
		expect(rowsOf("credito_pagos")[0]).toContain("'cp1', 'cr1', '2026-10-01', 700.0000");
	});

	it("convierte el origen de cada movimiento de inventario", () => {
		const origins = rowsOf("inventario_movimientos").map((row) => row.match(/'(inicial|ajuste|compra|venta)'/)?.[1]);

		expect(origins).toEqual(["inicial", "venta", "venta"]);
		expect(rowsOf("inventario_movimientos")[1]).toContain("'venta', 'sale1', NULL");
	});

	it("reemplaza el texto ref por llaves foráneas en el libro", () => {
		const rows = rowsOf("transacciones");
		const byFolio = (folio: string) => rows.find((row) => row.includes(`'${folio}'`)) ?? "";

		expect(byFolio("MOV-0001")).toMatch(/'a1', NULL, NULL, NULL\),?$/);
		expect(byFolio("MOV-0004")).toMatch(/NULL, 'sm1', NULL, NULL\),?$/);
		expect(byFolio("MOV-0006")).toMatch(/NULL, NULL, 'cr1', NULL\),?$/);
		expect(byFolio("MOV-0007")).toMatch(/NULL, NULL, NULL, 'cp1'\),?$/);
		expect(byFolio("MOV-0005")).toMatch(/NULL, NULL, NULL, NULL\),?$/);
		expect(byFolio("MOV-0001")).toContain("(SELECT id FROM categorias WHERE tipo = 'ingreso' AND nombre = 'Cobro de venta')");
	});

	it("no enlaza dos movimientos al mismo origen (la base lo prohíbe)", () => {
		const backup = createSampleLegacyBackup();
		backup.txns.push({ id: "t9", folio: "MOV-0009", date: "2026-08-30", auto: true, type: "ingreso", amount: 10, category: "Cobro de venta", ref: "sale1|a1" });
		const result = buildDatabaseSeed(backup, "2026-12-09");

		expect(result.report.warnings.join("\n")).toContain("su origen ya está enlazado a otro movimiento");
	});
});
