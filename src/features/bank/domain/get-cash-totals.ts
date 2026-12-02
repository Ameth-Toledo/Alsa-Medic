import { roundMoney } from "../../../core/lib/round-money";
import type { BankMovement } from "./models/bank-movement";
import type { CashTotals } from "./models/cash-totals";
import { sumMovements } from "./sum-movements";

export function getCashTotals(movements: BankMovement[]): CashTotals {
	const income = sumMovements(movements.filter((item) => item.type === "Ingreso"));
	const expense = sumMovements(movements.filter((item) => item.type === "Egreso"));

	return { income, expense, balance: roundMoney(income - expense) };
}
