import { roundMoney } from "../../../core/lib/round-money";
import type { ReportFinancialPosition } from "./models/report-financial-position";

export function getFinancialPosition(
	receivables: number,
	payables: number,
	inventoryValue: number,
): ReportFinancialPosition {
	return {
		receivables: roundMoney(receivables),
		payables: roundMoney(payables),
		inventory: roundMoney(inventoryValue),
		net: roundMoney(receivables - payables),
	};
}
