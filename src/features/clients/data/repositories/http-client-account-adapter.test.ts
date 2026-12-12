import { describe, expect, it } from "vitest";
import { createRecordingHttpClient, failure, ok } from "../../../../core/http/recording-http-client";
import { HttpClientAccountAdapter } from "./http-client-account-adapter";

const sale = (folio: string, clientId: string, client: string) => ({
	folio,
	client_id: clientId,
	client,
	date: "2026-12-01",
	total: 1000,
	paid: 400,
	credited: 50,
	balance: 550,
	payments: [{ id: "a1", date: "2026-12-02", amount: 400, method: "Efectivo", reference: null }],
	credit_notes: [{ id: "n1", date: "2026-12-03", amount: 50, reason: "Descuento" }],
});

describe("HttpClientAccountAdapter", () => {
	it("devuelve solo las ventas del cliente, con sus abonos y notas de crédito", async () => {
		const { http } = createRecordingHttpClient(() => ok([sale("VTA-0001", "c1", "Clínica"), sale("VTA-0002", "c2", "Otro")]));

		const sales = await new HttpClientAccountAdapter(http).getSalesByClient({ id: "c1", name: "Clínica" });

		expect(sales).toHaveLength(1);
		expect(sales[0]).toMatchObject({ folio: "VTA-0001", total: 1000, paid: 400, credited: 50, balance: 550 });
		expect(sales[0].payments[0]).toEqual({ id: "a1", date: "2026-12-02", amount: 400, method: "Efectivo", reference: undefined });
		expect(sales[0].creditNotes[0]).toMatchObject({ amount: 50, reason: "Descuento" });
	});

	it("registra el abono con POST a la venta por su folio", async () => {
		const { http, calls } = createRecordingHttpClient(() => ok({ sale: {}, income: {} }, 201));

		await new HttpClientAccountAdapter(http).registerPayment({
			saleFolio: "VTA-0001",
			amount: 100,
			date: "2026-12-05",
			method: "Transferencia",
			reference: "R-1",
		});

		expect(calls[0]).toEqual({
			method: "POST",
			path: "/api/v1/sales/VTA-0001/payments",
			body: { amount: 100, date: "2026-12-05", method: "Transferencia", reference: "R-1", note: null, project_id: null },
		});
	});

	it("al registrar, un abono mayor al saldo llega como el mensaje de la API", async () => {
		const { http } = createRecordingHttpClient(() => failure(409, "el monto no puede ser mayor al saldo pendiente"));

		await expect(
			new HttpClientAccountAdapter(http).registerPayment({ saleFolio: "VTA-0001", amount: 9999, date: "2026-12-05", method: "Efectivo" }),
		).rejects.toThrow(/mayor al saldo/);
	});
});
