import type { Credit } from "../models/credit";
import type { CreditInput } from "../models/credit-input";
import type { CreditPaymentInput } from "../models/credit-payment-input";
import type { CreditRepository } from "../repositories/credit-repository";

/** Repositorio falso para pruebas: guarda en memoria y anota lo que recibe. */
export function createFakeCreditRepository(credits: Credit[] = []) {
	const created: CreditInput[] = [];
	const payments: { creditId: string; input: CreditPaymentInput }[] = [];
	const deleted: string[] = [];

	const repository: CreditRepository = {
		getCredits: async () => credits,
		getCredit: async (id) => credits.find((item) => item.id === id),
		createCredit: async (input) => {
			created.push(input);
			return { ...baseCredit, ...input, id: "nuevo", annualRate: input.annualRate ?? 0 } as Credit;
		},
		registerPayment: async (creditId, input) => {
			payments.push({ creditId, input });
			return credits.find((item) => item.id === creditId)!;
		},
		deleteCredit: async (id) => {
			deleted.push(id);
		},
	};

	return { repository, created, payments, deleted };
}

export const baseCredit: Credit = {
	id: "cr-1",
	number: 1,
	folio: "CRED-001",
	creditor: "Banco",
	calculationMethod: "rate",
	amount: 1000,
	annualRate: 12,
	termMonths: 12,
	installment: 88.85,
	totalToPay: 1066.19,
	totalInterest: 66.19,
	date: "2026-01-10",
	schedule: [],
	payments: [],
};
