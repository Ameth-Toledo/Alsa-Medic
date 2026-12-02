import { describe, expect, it } from "vitest";
import type { TaxesTotals } from "../../domain/models/taxes-totals";
import type { TaxPurchase } from "../../domain/models/tax-purchase";
import { buildTaxesCsv } from "./build-taxes-csv";

const purchases: TaxPurchase[] = [
	{
		id: "p-1",
		date: "2026-11-12",
		supplierName: "Proveedor, A",
		concept: 'Guantes "estériles"',
		subtotal: 1000,
		shipping: 100,
		iva: 160,
		ivaWithheld: 106.67,
		isrWithheld: 12.5,
		total: 1140.83,
	},
];

const totals: TaxesTotals = {
	subtotal: 1000,
	shipping: 100,
	iva: 160,
	ivaWithheld: 106.67,
	isrWithheld: 12.5,
	totalWithheld: 119.17,
	total: 1140.83,
};

describe("CSV de impuestos", () => {
	it("incluye BOM, encabezados, fila y totales", () => {
		const csv = buildTaxesCsv(purchases, totals);

		expect(csv.startsWith("\uFEFFFecha,Proveedor,Concepto")).toBe(true);
		expect(csv).toContain(
			'2026-11-12,"Proveedor, A","Guantes ""estériles""",1000.00,100.00,160.00,106.67,12.50,1140.83',
		);
		expect(csv).toContain(
			"Totales,,,1000.00,100.00,160.00,106.67,12.50,1140.83",
		);
	});
});
