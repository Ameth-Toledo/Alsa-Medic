import { describe, expect, it } from "vitest";
import { getSupplierMovements } from "./get-supplier-movements";
import type { Purchase } from "./models/purchase";
import type { SupplierPayment } from "./models/supplier-payment";

const purchase: Purchase = {
	id: "c-1",
	supplierId: "p-1",
	date: "2026-11-01",
	concept: "Guantes",
	subtotal: 1000,
	shipping: 0,
	tax: 0,
};

const payment: SupplierPayment = {
	id: "pg-1",
	supplierId: "p-1",
	date: "2026-11-05",
	amount: 1000,
	method: "Efectivo",
};

describe("movimientos de un proveedor", () => {
	it("ordena por fecha y bloquea borrar una compra ya pagada", () => {
		const movements = getSupplierMovements([purchase], [payment]);

		expect(movements.map((item) => item.record.id)).toEqual(["pg-1", "c-1"]);
		expect(movements.map((item) => item.canDelete)).toEqual([true, false]);
	});

	it("permite borrar una compra sin pagos", () => {
		expect(getSupplierMovements([purchase], [])[0].canDelete).toBe(true);
	});
});
