import type { SaleIncomeMovement } from "../../domain/models/sale-income-movement";
import type { SalePaymentIncomeRepository } from "../../domain/repositories/sale-payment-income-repository";

const STORAGE_KEY = "alsa-medic-income-movements";

function readIncomes(): SaleIncomeMovement[] {
	if (typeof window === "undefined") return [];

	try {
		const stored = window.localStorage.getItem(STORAGE_KEY);
		if (!stored) return [];

		const parsed: unknown = JSON.parse(stored);
		return Array.isArray(parsed) ? (parsed as SaleIncomeMovement[]) : [];
	} catch {
		return [];
	}
}

function writeIncomes(incomes: SaleIncomeMovement[]) {
	if (typeof window === "undefined") return;
	window.localStorage.setItem(STORAGE_KEY, JSON.stringify(incomes));
}

export const localStorageSalePaymentIncomeRepository: SalePaymentIncomeRepository = {
	getIncomes: () => readIncomes(),
	saveIncome: (income) => {
		writeIncomes([income, ...readIncomes().filter((item) => item.id !== income.id)]);
	},
	deleteBySaleFolio: (folio) => {
		writeIncomes(readIncomes().filter((income) => income.saleFolio !== folio));
	},
};
