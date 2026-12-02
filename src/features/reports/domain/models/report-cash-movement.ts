import type { ReportCashMovementType } from "./report-cash-movement-type";

export interface ReportCashMovement {
	id: string;
	date: string;
	type: ReportCashMovementType;
	category: string;
	amount: number;
	project?: string;
}
