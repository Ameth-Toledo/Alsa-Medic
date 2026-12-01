import { describe, expect, it } from "vitest";
import { GetSuppliersOverviewUseCase } from "./get-suppliers-overview";

describe("resumen de proveedores", () => {
	it("ordena por nombre y reutiliza cada saldo en el resumen", () => {
		const base = { date: "2026-11-28", concept: "Compra", shipping: 0, tax: 0 };
		const overview = new GetSuppliersOverviewUseCase(
			{
				getSuppliers: () => [
					{ id: "prv-2", number: 2, name: "Zeta" },
					{ id: "prv-1", number: 1, name: "Alfa" },
				],
				saveSupplier: () => {},
			},
			{
				getPurchases: () => [
					{ ...base, id: "c-1", supplierId: "prv-1", subtotal: 100 },
					{ ...base, id: "c-2", supplierId: "prv-2", subtotal: 50 },
				],
				getPayments: () => [
					{ id: "p-1", supplierId: "prv-2", date: "2026-11-28", amount: 80, method: "Efectivo" },
				],
			},
		).execute();

		expect(overview.suppliers.map((item) => item.name)).toEqual(["Alfa", "Zeta"]);
		expect(overview.balances["prv-2"]).toEqual({ invested: 50, paid: 80, balance: -30 });
		expect(overview.summary).toEqual({ count: 2, invested: 150, payable: 100 });
	});
});
