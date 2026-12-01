import type { MonthlyCashFlow } from "../../domain/models/monthly-cash-flow";

export interface CashFlowPoint extends MonthlyCashFlow {
	month: string;
}
