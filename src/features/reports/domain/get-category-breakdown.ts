import { roundMoney } from "../../../core/lib/round-money";
import type { ReportCashMovement } from "./models/report-cash-movement";
import type { ReportCashMovementType } from "./models/report-cash-movement-type";
import type { ReportCategoryTotal } from "./models/report-category-total";

export function getCategoryBreakdown(
	movements: ReportCashMovement[],
	type: ReportCashMovementType,
): ReportCategoryTotal[] {
	const totals = new Map<string, number>();

	for (const movement of movements) {
		if (movement.type !== type) continue;

		totals.set(
			movement.category,
			(totals.get(movement.category) ?? 0) + movement.amount,
		);
	}

	return [...totals.entries()]
		.map(([category, amount]) => ({ category, amount: roundMoney(amount) }))
		.sort(
			(first, second) =>
				second.amount - first.amount ||
				first.category.localeCompare(second.category, "es"),
		);
}
