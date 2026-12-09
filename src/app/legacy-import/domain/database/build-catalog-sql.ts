import { normalizeText } from "../../../../core/lib/text";
import type { LegacyBackup } from "../models/legacy-backup";
import { buildInsert } from "./build-insert";
import { schemaCategories } from "./schema-categories";
import { sqlDecimal, sqlInteger, sqlText, sqlTimestamp, sqlDate } from "./sql-value";

function buildSettingsSql(backup: LegacyBackup) {
	const { business, tagline, currency, theme } = backup.meta;
	const sets = [
		business ? `negocio = ${sqlText(business)}` : undefined,
		tagline ? `lema = ${sqlText(tagline)}` : undefined,
		currency && /^[A-Z]{3}$/.test(currency) ? `moneda = ${sqlText(currency)}` : undefined,
		theme ? `tema = ${sqlText(theme)}` : undefined,
	].filter(Boolean);
	return sets.length ? [`UPDATE configuracion SET ${sets.join(", ")} WHERE id = 1;`] : [];
}

/** Categorías del respaldo y las que usan los movimientos y aún no existen en el esquema. */
export function getExtraCategories(backup: LegacyBackup) {
	const wanted: { tipo: "ingreso" | "egreso"; nombre: string }[] = [
		...(backup.meta.incomeCats ?? []).map((nombre) => ({ tipo: "ingreso" as const, nombre })),
		...(backup.meta.expenseCats ?? []).map((nombre) => ({ tipo: "egreso" as const, nombre })),
		...backup.txns.map((txn) => ({ tipo: txn.type as "ingreso" | "egreso", nombre: txn.category })),
	];
	const seen = new Set<string>();
	// La base compara sin distinguir mayúsculas ni acentos (utf8mb4_0900_ai_ci).
	return wanted.filter(({ tipo, nombre }) => {
		const key = `${tipo}:${normalizeText(nombre)}`;
		if (!nombre.trim() || seen.has(key) || schemaCategories[tipo].some((known) => normalizeText(known) === normalizeText(nombre))) return false;
		seen.add(key);
		return true;
	});
}

export function buildCatalogSql(backup: LegacyBackup): string[] {
	return [
		...buildSettingsSql(backup),
		...buildInsert(
			"categorias",
			["tipo", "nombre"],
			getExtraCategories(backup).map(({ tipo, nombre }) => [sqlText(tipo), sqlText(nombre)]),
		),
		...buildInsert(
			"consecutivos",
			["clave", "valor"],
			Object.entries(backup.seq).map(([clave, valor]) => [sqlText(clave), sqlInteger(valor)]),
		),
		...buildInsert(
			"clientes",
			["id", "folio", "nombre", "contacto", "telefono", "email", "rfc", "direccion", "notas", "creado_en"],
			backup.clients.map((client) => [
				sqlText(client.id), sqlText(client.folio), sqlText(client.name), sqlText(client.contact),
				sqlText(client.phone), sqlText(client.email), sqlText(client.rfc), sqlText(client.addr),
				sqlText(client.notes), sqlTimestamp(client.createdAt),
			]),
		),
		...buildInsert(
			"proveedores",
			["id", "folio", "nombre", "contacto", "telefono", "email", "rfc", "notas", "creado_en"],
			backup.suppliers.map((supplier) => [
				sqlText(supplier.id), sqlText(supplier.folio), sqlText(supplier.name), sqlText(supplier.contact),
				sqlText(supplier.phone), sqlText(supplier.email), sqlText(supplier.rfc), sqlText(supplier.notes),
				sqlTimestamp(supplier.createdAt),
			]),
		),
		...buildInsert(
			"proyectos",
			["id", "folio", "nombre", "tipo", "estatus", "cliente_id", "meta", "fecha_inicio", "fecha_fin", "descripcion", "creado_en"],
			backup.projects.map((project) => [
				sqlText(project.id), sqlText(project.folio), sqlText(project.name),
				sqlText(project.type ?? "producto"), sqlText(project.status ?? "activo"), sqlText(project.clientId),
				sqlDecimal(project.goal ?? 0, 4), sqlDate(project.startDate), sqlDate(project.endDate),
				sqlText(project.desc), sqlTimestamp(project.createdAt),
			]),
		),
		...buildInsert(
			"productos",
			["id", "folio", "nombre", "sku", "unidad", "stock_minimo", "costo", "precio", "proyecto_id", "origen", "creado_en"],
			backup.products.map((product) => [
				sqlText(product.id), sqlText(product.folio), sqlText(product.name), sqlText(product.sku),
				sqlText(product.unit ?? "pza"), sqlDecimal(product.min ?? 0, 2), sqlDecimal(product.cost ?? 0, 4),
				sqlDecimal(product.price ?? 0, 4), sqlText(product.projectId), sqlText(product.origin),
				sqlTimestamp(product.createdAt),
			]),
		),
	];
}
