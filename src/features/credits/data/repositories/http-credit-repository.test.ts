import { describe, expect, it } from "vitest";
import { createRecordingHttpClient, failure, ok } from "../../../../core/http/recording-http-client";
import { HttpCreditRepository } from "./http-credit-repository";

const api = {
	id: "u1",
	number: 4,
	folio: "CRED-004",
	creditor: "Banco",
	calculation_method: "rate",
	amount: 1000,
	annual_rate: 12,
	term_months: 12,
	installment: 88.85,
	total_to_pay: 1066.19,
	total_interest: 66.19,
	date: "2026-01-10",
	notes: null,
	schedule: [{ number: 1, due_date: "2026-02-10", amount: 88.85, principal: 78.85, interest: 10, balance: 921.15 }],
	payments: [{ id: "p1", date: "2026-02-10", amount: 88.85, principal: 78.85, interest: 10, method: "Efectivo", note: null }],
};

describe("HttpCreditRepository", () => {
	it("adapta el crédito con su tabla y pagos", async () => {
		const { http } = createRecordingHttpClient(() => ok({ credits: [api], summary: { total: 1 } }));

		const [credit] = await new HttpCreditRepository(http).getCredits();

		expect(credit).toMatchObject({ id: "u1", folio: "CRED-004", annualRate: 12, totalToPay: 1066.19, notes: undefined });
		expect(credit.schedule[0]).toEqual({ number: 1, dueDate: "2026-02-10", amount: 88.85, principal: 78.85, interest: 10, balance: 921.15 });
		expect(credit.payments[0]).toMatchObject({ id: "p1", method: "Efectivo", note: undefined });
	});

	it("crea con el cuerpo de la API y acepta la respuesta con el movimiento que generó", async () => {
		const { http, calls } = createRecordingHttpClient(() => ok({ credit: api, movement: { id: "m" } }, 201));

		const credit = await new HttpCreditRepository(http).createCredit({
			creditor: "Banco",
			calculationMethod: "fixed",
			amount: 1000,
			fixedTotal: 1200,
			termMonths: 12,
			date: "2026-01-10",
		});

		expect(credit.id).toBe("u1");
		expect(calls[0]).toEqual({
			method: "POST",
			path: "/api/v1/credits",
			body: {
				creditor: "Banco",
				calculation_method: "fixed",
				amount: 1000,
				annual_rate: null,
				fixed_total: 1200,
				term_months: 12,
				date: "2026-01-10",
				notes: null,
			},
		});
	});

	it("devuelve undefined si no existe y propaga el motivo del rechazo de un pago", async () => {
		const missing = createRecordingHttpClient(() => failure(404, "no encontrado"));
		expect(await new HttpCreditRepository(missing.http).getCredit("x")).toBeUndefined();

		const rejected = createRecordingHttpClient(() => failure(409, "el pago supera el saldo"));
		await expect(
			new HttpCreditRepository(rejected.http).registerPayment("u1", { amount: 9e6, date: "2026-02-10", method: "Efectivo" }),
		).rejects.toThrow("supera el saldo");
	});
});
