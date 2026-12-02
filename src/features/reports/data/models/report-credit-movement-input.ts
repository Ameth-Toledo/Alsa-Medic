import type { ReportCashMovementType } from "../../domain/models/report-cash-movement-type";

export interface ReportCreditMovementInput {
	id: string;
	date: string;
	type: ReportCashMovementType;
	category: string;
	amount: number;
}
