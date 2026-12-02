import { describe, expect, it } from "vitest";
import type { TaxPurchase } from "../models/tax-purchase";
import type { TaxPurchaseRepository } from "../repositories/tax-purchase-repository";
import { GetTaxesOverviewUseCase } from "./get-taxes-overview";

class FakeTaxPurchaseRepository implements TaxPurchaseRepository {
	constructor(private readonly purchases: TaxPurchase[]) {}

	getTaxPurchases() {
		return this.purchases;
	}
}

const purchases: TaxPurchase[] = [
	{
		id: "p-1",
		date: "2026-11-12",
		supplierName: "Proveedor A",
		concept: "Consumibles",
		subtotal: 1000,
		shipping: 0,
		iva: 160,
		ivaWithheld: 106.67,
		isrWithheld: 12.5,
		total: 1040.83,
	},
	{
		id: "p-2",
		date: "2025-11-12",
		supplierName: "Proveedor B",
		concept: "Guantes",
		subtotal: 500,
		shipping: 0,
		iva: 80,
		ivaWithheld: 0,
		isrWithheld: 0,
		total: 580,
	},
];

describe("caso de uso de vista de impuestos", () => {
	it("filtra por periodo y calcula totales", () => {
		const useCase = new GetTaxesOverviewUseCase(
			new FakeTaxPurchaseRepository(purchases),
		);
		const result = useCase.execute("year", new Date(2026, 11, 1));

		expect(result.period).toBe("year");
		expect(result.purchases.map((purchase) => purchase.id)).toEqual(["p-1"]);
		expect(result.totals.totalWithheld).toBe(119.17);
	});

	it("usa histórico por defecto", () => {
		const useCase = new GetTaxesOverviewUseCase(
			new FakeTaxPurchaseRepository(purchases),
		);
		const result = useCase.execute(undefined, new Date(2026, 11, 1));

		expect(result.period).toBe("historic");
		expect(result.purchases).toHaveLength(2);
	});
});
