import { describe, expect, it } from "vitest";
import { getSupplierBalance } from "./get-supplier-balance";

const purchase = {
	id: "c-1",
	supplierId: "prv-1",
	date: "2026-11-28",
	concept: "Guantes",
	subtotal: 100,
	shipping: 10,
	tax: 16,
};
const payment = {
	id: "p-1",
	supplierId: "prv-1",
	date: "2026-11-28",
	amount: 26,
	method: "Efectivo" as const,
};

describe("saldo de un proveedor", () => {
	it("es lo invertido menos lo pagado, solo de ese proveedor", () => {
		expect(
			getSupplierBalance(
				"prv-1",
				[purchase, { ...purchase, id: "c-2", supplierId: "prv-2" }],
				[payment],
			),
		).toEqual({ invested: 126, paid: 26, balance: 100 });
	});
});
