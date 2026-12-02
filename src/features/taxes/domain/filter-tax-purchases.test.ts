import { describe, expect, it } from "vitest";
import { filterTaxPurchases } from "./filter-tax-purchases";
import type { TaxPurchase } from "./models/tax-purchase";

const purchases: TaxPurchase[] = [
	{
		id: "p-1",
		date: "2026-06-05",
		supplierName: "Proveedor A",
		concept: "Jeringas",
		subtotal: 1000,
		shipping: 0,
		iva: 160,
		ivaWithheld: 0,
		isrWithheld: 0,
		total: 1160,
	},
	{
		id: "p-2",
		date: "2026-08-10",
		supplierName: "Proveedor B",
		concept: "Guantes",
		subtotal: 500,
		shipping: 0,
		iva: 0,
		ivaWithheld: 40,
		isrWithheld: 5,
		total: 455,
	},
	{
		id: "p-3",
		date: "2026-08-20",
		supplierName: "Proveedor C",
		concept: "Sin impuestos",
		subtotal: 300,
		shipping: 20,
		iva: 0,
		ivaWithheld: 0,
		isrWithheld: 0,
		total: 320,
	},
	{
		id: "p-4",
		date: "2025-08-15",
		supplierName: "Proveedor D",
		concept: "Gasa",
		subtotal: 200,
		shipping: 0,
		iva: 32,
		ivaWithheld: 0,
		isrWithheld: 0,
		total: 232,
	},
];

describe("filtro de compras para impuestos", () => {
	const today = new Date(2026, 7, 15);

	it("excluye compras sin IVA ni retenciones", () => {
		const result = filterTaxPurchases(purchases, "historic", today);

		expect(result.map((purchase) => purchase.id)).toEqual([
			"p-2",
			"p-1",
			"p-4",
		]);
	});

	it("filtra por mes y conserva el orden más reciente primero", () => {
		const result = filterTaxPurchases(purchases, "month", today);

		expect(result.map((purchase) => purchase.id)).toEqual(["p-2"]);
	});

	it("filtra por año", () => {
		const result = filterTaxPurchases(purchases, "year", today);

		expect(result.map((purchase) => purchase.id)).toEqual(["p-2", "p-1"]);
	});
});
