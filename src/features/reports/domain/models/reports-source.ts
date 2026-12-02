import type { ReportCashMovement } from "./report-cash-movement";
import type { ReportProject } from "./report-project";
import type { ReportSale } from "./report-sale";

export interface ReportsSource {
	businessName: string;
	sales: ReportSale[];
	movements: ReportCashMovement[];
	projects: ReportProject[];
	projectExpenses: Record<string, number>;
	receivables: number;
	payables: number;
	inventoryValue: number;
}
