import { describe, expect, it } from "vitest";
import { getTaxesTotals } from "./get-taxes-totals";
import type { TaxPurchase } from "./models/tax-purchase";

describe("totales de impuestos", () => {
	it("suma cada columna y calcula el total retenido", () => {
		const purchases: TaxPurchase[] = [
			{
				id: "p-1",
				date: "2026-11-12",
				supplierName: "Proveedor A",
				concept: "Consumibles",
				subtotal: 1000,
				shipping: 100,
				iva: 160,
				ivaWithheld: 106.67,
				isrWithheld: 12.5,
				total: 1140.83,
			},
			{
				id: "p-2",
				date: "2026-10-02",
				supplierName: "Proveedor B",
				concept: "Cubrebocas",
				subtotal: 500,
				shipping: 0,
				iva: 80,
				ivaWithheld: 0,
				isrWithheld: 0,
				total: 580,
			},
		];

		expect(getTaxesTotals(purchases)).toEqual({
			subtotal: 1500,
			shipping: 100,
			iva: 240,
			ivaWithheld: 106.67,
			isrWithheld: 12.5,
			totalWithheld: 119.17,
			total: 1720.83,
		});
	});

	it("devuelve ceros sin compras", () => {
		expect(getTaxesTotals([])).toEqual({
			subtotal: 0,
			shipping: 0,
			iva: 0,
			ivaWithheld: 0,
			isrWithheld: 0,
			totalWithheld: 0,
			total: 0,
		});
	});
});
