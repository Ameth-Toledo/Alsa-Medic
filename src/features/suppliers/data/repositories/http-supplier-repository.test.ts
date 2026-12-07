import { describe, expect, it } from "vitest";
import { createRecordingHttpClient, failure, ok } from "../../../../core/http/recording-http-client";
import { HttpSupplierLedgerRepository } from "./http-supplier-ledger-repository";
import { HttpSupplierRepository } from "./http-supplier-repository";

describe("HttpSupplierRepository", () => {
	it("adapta el proveedor y devuelve undefined si no existe", async () => {
		const found = createRecordingHttpClient(() =>
			ok({ id: "u1", number: 3, code: "PRV-003", name: "Proveedor", rfc: "ABC010101XYZ", email: null }),
		);
		expect(await new HttpSupplierRepository(found.http).getSupplier("u1")).toEqual({
			id: "u1",
			number: 3,
			name: "Proveedor",
			contact: undefined,
			phone: undefined,
			email: undefined,
			rfc: "ABC010101XYZ",
			address: undefined,
			notes: undefined,
		});

		const missing = createRecordingHttpClient(() => failure(404, "no encontrado"));
		expect(await new HttpSupplierRepository(missing.http).getSupplier("x")).toBeUndefined();
	});

	it("propaga el motivo cuando la API no deja eliminar un proveedor con registros", async () => {
		const { http } = createRecordingHttpClient(() => failure(409, "el proveedor tiene registros relacionados"));

		await expect(new HttpSupplierRepository(http).deleteSupplier("u1")).rejects.toThrow("registros");
	});
});

describe("HttpSupplierLedgerRepository", () => {
	it("lee el libro del proveedor", async () => {
		const { http, calls } = createRecordingHttpClient(() =>
			ok({
				purchases: [{ id: "c1", supplier_id: "u1", date: "2026-12-01", concept: "A", subtotal: 100, shipping: 10, tax: 16 }],
				payments: [{ id: "g1", supplier_id: "u1", date: "2026-12-02", amount: 50, method: "Efectivo", reference: null, transaction_id: "t1" }],
			}),
		);

		const ledger = await new HttpSupplierLedgerRepository(http).getLedger("u1");

		expect(calls[0].path).toBe("/api/v1/suppliers/u1/ledger");
		expect(ledger.purchases[0]).toMatchObject({ id: "c1", supplierId: "u1", tax: 16 });
		expect(ledger.payments[0]).toMatchObject({ id: "g1", transactionId: "t1", reference: undefined });
	});

	it("crea la compra con el cuerpo de la API", async () => {
		const { http, calls } = createRecordingHttpClient(() => ok({ purchase: {} }, 201));

		await new HttpSupplierLedgerRepository(http).createPurchase({
			supplierId: "u1",
			date: "2026-12-01",
			items: [{ concept: "Guantes", quantity: 2, unitCost: 5 }],
			shipping: 0,
			includesTax: false,
			payNow: false,
			method: "Efectivo",
		});

		expect(calls[0]).toEqual({
			method: "POST",
			path: "/api/v1/purchases",
			body: {
				supplier_id: "u1",
				date: "2026-12-01",
				items: [{ product_id: null, concept: "Guantes", quantity: 2, unit_cost: 5 }],
				shipping: 0,
				includes_tax: false,
				pay_now: false,
				method: "Efectivo",
				reference: null,
			},
		});
	});

	it("registra y elimina pagos en sus rutas", async () => {
		const { http, calls } = createRecordingHttpClient(() => ok({}, 201));
		const repository = new HttpSupplierLedgerRepository(http);

		await repository.registerPayment("u1", { amount: 20, date: "2026-12-03", method: "Cheque" });
		await repository.deletePayment("g1");

		expect(calls[0]).toMatchObject({ method: "POST", path: "/api/v1/suppliers/u1/payments", body: { amount: 20, reference: null } });
		expect(calls[1]).toMatchObject({ method: "DELETE", path: "/api/v1/supplier-payments/g1" });
	});
});
