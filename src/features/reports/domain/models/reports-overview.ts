import type { ReportCategoryTotal } from "./report-category-total";
import type { ReportFinancialPosition } from "./report-financial-position";
import type { ReportIncomeStatement } from "./report-income-statement";
import type { ReportMonthlyFlowPoint } from "./report-monthly-flow-point";
import type { ReportProjectPerformance } from "./report-project-performance";

export interface ReportsOverview {
	businessName: string;
	incomeStatement: ReportIncomeStatement;
	financialPosition: ReportFinancialPosition;
	monthlyFlow: ReportMonthlyFlowPoint[];
	flowTicks: number[];
	incomeCategories: ReportCategoryTotal[];
	expenseCategories: ReportCategoryTotal[];
	projectPerformance: ReportProjectPerformance[];
}
