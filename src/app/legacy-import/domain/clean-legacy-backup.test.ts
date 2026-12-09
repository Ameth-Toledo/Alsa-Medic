import { describe, expect, it } from "vitest";
import { cleanLegacyBackup } from "./clean-legacy-backup";
import { createCleaningContext } from "./cleaning/create-cleaning-context";
import { createSampleLegacyBackup } from "./sample-legacy-backup";

function clean(mutate: (backup: ReturnType<typeof createSampleLegacyBackup>) => void) {
	const backup = createSampleLegacyBackup();
	mutate(backup);
	const cleaning = createCleaningContext();
	const result = cleanLegacyBackup(backup, cleaning.context);
	return { result, warnings: cleaning.warnings().join("\n"), cleanups: cleaning.cleanups() };
}

describe("limpieza del respaldo anterior", () => {
	it("deja los textos sin espacios de más y los vacíos como vacíos reales", () => {
		const { result, cleanups } = clean((backup) => {
			backup.clients[0].name = "  DR.   PRUEBA ";
			backup.clients[0].notes = "Línea 1  \n   Línea 2\\x";
		});

		expect(result.clients[0].name).toBe("DR. PRUEBA");
		expect(result.clients[0].notes).toBe("Línea 1\nLínea 2/x");
		expect(result.clients[0].email).toBeUndefined();
		expect(cleanups.map((item) => item.label)).toContain("Textos vacíos ('') guardados como vacíos reales (NULL)");
	});

	it("normaliza el correo y el RFC, y omite los inválidos", () => {
		const { result, warnings } = clean((backup) => {
			backup.clients[0].email = " Ventas@Demo.COM ";
			backup.clients[0].rfc = "abc 010101-ab1";
			backup.clients[1].email = "no-es-correo";
			backup.clients[1].rfc = "ABCDEFGHIJKLMNOP";
		});

		expect(result.clients[0]).toMatchObject({ email: "ventas@demo.com", rfc: "ABC010101AB1" });
		expect(result.clients[1].email).toBeUndefined();
		expect(result.clients[1].rfc).toBeUndefined();
		expect(warnings).toContain("el correo «no-es-correo» no es válido");
		expect(warnings).toContain("tiene más de 13 caracteres");
	});

	it("recorta lo que no cabe en la base y lo avisa", () => {
		const { result, warnings } = clean((backup) => {
			backup.clients[0].phone = "5".repeat(40);
		});

		expect(result.clients[0].phone).toHaveLength(30);
		expect(warnings).toContain("se recortó a 30 caracteres");
	});

	it("quita abonos, renglones y movimientos con importes inválidos", () => {
		const { result, warnings } = clean((backup) => {
			backup.sales[0].movs?.push({ id: "a9", type: "abono", amount: 0, date: "2026-08-30" });
			backup.sales[1].items.push({ desc: "Mal", qty: 0, price: 10 });
			backup.txns.push({ id: "t9", folio: "MOV-0009", date: "2026-08-30", type: "egreso", amount: -5, category: "Servicios" });
			backup.stockMoves.push({ id: "m9", productId: "no-existe", type: "entrada", qty: 1, date: "2026-08-30" });
		});

		expect(result.sales[0].movs).toHaveLength(2);
		expect(result.sales[1].items).toHaveLength(2);
		expect(result.txns.map((txn) => txn.id)).not.toContain("t9");
		expect(result.stockMoves.map((move) => move.id)).not.toContain("m9");
		expect(warnings).toContain("se quitó un abono con monto o fecha inválidos");
		expect(warnings).toContain("Se omitió el movimiento MOV-0009");
	});

	it("quita las referencias a registros que ya no existen", () => {
		const { result, warnings } = clean((backup) => {
			backup.sales[0].clientId = "fantasma";
			backup.sales[0].items[0].productId = "fantasma";
			backup.quotes[0].saleId = "fantasma";
			backup.txns[0].ref = "fantasma|a1";
		});

		expect(result.sales[0].clientId).toBeUndefined();
		expect(result.sales[0].items[0].productId).toBeUndefined();
		expect(result.quotes[0].saleId).toBeUndefined();
		expect(result.txns[0].ref).toBeUndefined();
		expect(warnings).toContain("Venta VTA-0001: su cliente ya no existe");
	});

	it("quita SKU repetidos porque la base exige que sean únicos", () => {
		const { result } = clean((backup) => {
			backup.products[0].sku = "ABC-1";
			backup.products[1].sku = "abc-1";
		});

		expect(result.products[0].sku).toBe("ABC-1");
		expect(result.products[1].sku).toBeUndefined();
	});

	it("calcula el total a pagar de un crédito que venía en 0", () => {
		const { result, cleanups } = clean((backup) => {
			backup.credits.push({ id: "cr2", folio: "CRED-002", acreedor: "OTRO", monto: 1800.47, mode: "tasa", tasa: 0, totalPagar: 0, plazo: 1, fechaInicio: "2026-10-31", pagos: [] });
		});

		expect(result.credits[1]).toMatchObject({ totalPagar: 1800.47, plazo: 1 });
		expect(cleanups.map((item) => item.label)).toContain("Totales a pagar de créditos calculados (venían en 0)");
	});

	it("omite registros con id o folio repetido, vacío o demasiado largo", () => {
		const { result, warnings } = clean((backup) => {
			backup.clients.push({ ...backup.clients[0], id: "c9" });
			backup.suppliers.push({ ...backup.suppliers[0], id: "s1", folio: "PRV-009" });
			backup.products.push({ ...backup.products[0], id: "pr9", folio: "F".repeat(25) });
			backup.txns.push({ ...backup.txns[4], id: "t9" });
		});

		expect(result.clients.map((client) => client.id)).toEqual(["c1", "c2"]);
		expect(result.suppliers).toHaveLength(2);
		expect(result.products).toHaveLength(2);
		expect(result.txns.map((txn) => txn.id)).not.toContain("t9");
		expect(warnings).toContain("Clientes: el id o folio CLI-001 está repetido");
		expect(warnings).toContain("demasiado largo");
	});

	it("rechaza cantidades que al redondear quedan en 0 (la base exige mayor a 0)", () => {
		const { result } = clean((backup) => {
			backup.sales[1].items.push({ desc: "Casi nada", qty: 0.004, price: 10 });
			backup.sales[0].movs?.push({ id: "a8", type: "abono", amount: 0.00001, date: "2026-08-30" });
		});

		expect(result.sales[1].items).toHaveLength(2);
		expect(result.sales[0].movs).toHaveLength(2);
	});

	it("omite los movimientos de venta que no son abonos", () => {
		const { result, warnings } = clean((backup) => {
			backup.sales[0].movs?.push({ id: "n1", type: "nota", amount: 50, date: "2026-08-30" });
		});

		expect(result.sales[0].movs?.map((mov) => mov.id)).toEqual(["a1", "a2"]);
		expect(warnings).toContain('se omitió un movimiento de tipo "nota"');
	});

	it("limpia el nombre de la moneda, el tema y las categorías del negocio", () => {
		const { result } = clean((backup) => {
			backup.meta.currency = "mxn";
			backup.meta.theme = "azul";
			backup.meta.incomeCats = [" Ventas\\ ", "", "Otros ingresos"];
		});

		expect(result.meta).toMatchObject({ currency: "MXN", theme: undefined, incomeCats: ["Ventas/", "Otros ingresos"] });
	});

	it("deja intacto un respaldo que ya está limpio", () => {
		const { cleanups } = clean(() => {});

		expect(cleanups.map((item) => item.label).filter((label) => !label.includes("vacíos reales"))).toEqual([]);
	});
});
