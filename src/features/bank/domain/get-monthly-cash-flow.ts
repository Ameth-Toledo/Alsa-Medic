import { getCashTotals } from "./get-cash-totals";
import type { BankMovement } from "./models/bank-movement";
import type { MonthlyCashFlow } from "./models/monthly-cash-flow";

/** Últimos `months` meses, incluido el de `today`. */
export function getMonthlyCashFlow(
	movements: BankMovement[],
	today: Date,
	months = 6,
): MonthlyCashFlow[] {
	return Array.from({ length: months }, (_, index) => {
		const date = new Date(
			today.getFullYear(),
			today.getMonth() - (months - 1 - index),
			1,
		);
		const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
		const { income, expense } = getCashTotals(
			movements.filter((item) => item.date.startsWith(key)),
		);

		return { key, income, expense };
	});
}
