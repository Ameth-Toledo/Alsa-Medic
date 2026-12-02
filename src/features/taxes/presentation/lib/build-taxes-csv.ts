import type { TaxesTotals } from "../../domain/models/taxes-totals";
import type { TaxPurchase } from "../../domain/models/tax-purchase";

const headers = [
	"Fecha",
	"Proveedor",
	"Concepto",
	"Subtotal",
	"Envío",
	"IVA",
	"Retención IVA",
	"Retención ISR",
	"Total",
];

function escapeCsv(value: string) {
	const clean = value.replace(/\r?\n/g, " ");
	return /[",\r\n]/.test(clean) ? `"${clean.replaceAll('"', '""')}"` : clean;
}

function money(value: number) {
	return value.toFixed(2);
}

export function buildTaxesCsv(
	purchases: TaxPurchase[],
	totals: TaxesTotals,
) {
	const rows = purchases.map((purchase) =>
		[
			escapeCsv(purchase.date),
			escapeCsv(purchase.supplierName),
			escapeCsv(purchase.concept),
			money(purchase.subtotal),
			money(purchase.shipping),
			money(purchase.iva),
			money(purchase.ivaWithheld),
			money(purchase.isrWithheld),
			money(purchase.total),
		].join(","),
	);
	const totalsRow = [
		"Totales",
		"",
		"",
		money(totals.subtotal),
		money(totals.shipping),
		money(totals.iva),
		money(totals.ivaWithheld),
		money(totals.isrWithheld),
		money(totals.total),
	].join(",");

	return `\uFEFF${[headers.join(","), ...rows, totalsRow].join("\r\n")}\r\n`;
}
