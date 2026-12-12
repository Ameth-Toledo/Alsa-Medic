import { describe, expect, it } from "vitest";
import type { Credit } from "../models/credit";
import type { CreditRepository } from "../repositories/credit-repository";
import { GetCreditDetailUseCase } from "./get-credit-detail";

const credit: Credit = {
	id: "c1",
	number: 4,
	folio: "CRED-004",
	creditor: "Banco",
	calculationMethod: "rate",
	amount: 200,
	annualRate: 12,
	termMonths: 2,
	installment: 110,
	totalToPay: 220,
	totalInterest: 20,
	date: "2026-10-01",
	schedule: [
		{ number: 1, dueDate: "2026-11-01", amount: 110, principal: 100, interest: 10, balance: 100 },
		{ number: 2, dueDate: "2026-12-01", amount: 110, principal: 100, interest: 10, balance: 0 },
	],
	payments: [{ id: "p1", date: "2026-11-01", amount: 110, principal: 100, interest: 10, method: "Transferencia" }],
};

const repository = (value: Credit | undefined) => ({ getCredit: async () => value }) as unknown as CreditRepository;

describe("detalle del crédito", () => {
	it("calcula cifras, cuotas, la siguiente por pagar y lo que falta", async () => {
		const detail = await new GetCreditDetailUseCase(repository(credit)).execute("c1", "2026-11-15");

		expect(detail?.figures).toMatchObject({ paid: 110, principalPaid: 100, interestPaid: 10, balance: 100 });
		expect(detail?.installments.map((row) => row.state)).toEqual(["Pagada", "Pendiente"]);
		expect(detail?.nextInstallment?.number).toBe(2);
		expect(detail?.toPay).toBe(110);
	});

	it("no hay siguiente cuota si el crédito está liquidado", async () => {
		const settled = { ...credit, payments: [{ ...credit.payments[0], amount: 220, principal: 200, interest: 20 }] };
		const detail = await new GetCreditDetailUseCase(repository(settled)).execute("c1", "2026-11-15");

		expect(detail?.figures.isSettled).toBe(true);
		expect(detail?.nextInstallment).toBeUndefined();
		expect(detail?.toPay).toBe(0);
	});

	it("devuelve undefined si el crédito no existe", async () => {
		expect(await new GetCreditDetailUseCase(repository(undefined)).execute("x", "2026-11-15")).toBeUndefined();
	});
});
