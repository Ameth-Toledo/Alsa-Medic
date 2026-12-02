import { describe, expect, it } from "vitest";
import { GetSupplierDetailUseCase } from "./get-supplier-detail";

function build() {
	return new GetSupplierDetailUseCase(
		{
			getSuppliers: () => [
				{ id: "p-1", number: 1, name: "Proveedor Uno" },
				{ id: "p-2", number: 2, name: "Proveedor Dos" },
			],
			saveSupplier: () => {},
			deleteSupplier: () => {},
		},
		{
			getPurchases: () => [
				{ id: "c-1", supplierId: "p-1", date: "2026-11-01", concept: "A", subtotal: 1000, shipping: 0, tax: 0 },
				{ id: "c-2", supplierId: "p-2", date: "2026-11-02", concept: "B", subtotal: 500, shipping: 0, tax: 0 },
			],
			getPayments: () => [
				{ id: "pg-1", supplierId: "p-1", date: "2026-11-03", amount: 400, method: "Efectivo" },
			],
			savePurchase: () => {},
			savePayment: () => {},
			deletePurchase: () => {},
			deletePayment: () => {},
		},
		{
			getProducts: () => [{ id: "art-1", name: "Guantes", unitCost: 10 }],
			saveEntry: () => {},
			deleteEntriesByPurchase: () => {},
		},
	);
}

describe("detalle de proveedor", () => {
	it("trae solo lo suyo con su saldo y los productos", () => {
		const detail = build().execute("p-1");

		expect(detail?.purchases.map((item) => item.id)).toEqual(["c-1"]);
		expect(detail?.movements.map((item) => item.record.id)).toEqual(["pg-1", "c-1"]);
		expect(detail?.balance).toEqual({ invested: 1000, paid: 400, balance: 600 });
		expect(detail?.products).toHaveLength(1);
	});

	it("devuelve undefined si no existe", () => {
		expect(build().execute("p-9")).toBeUndefined();
	});
});
