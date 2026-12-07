import type { AccountReceivable } from "./account-receivable";
import type { FinancialOverview } from "./financial-overview";
import type { LowStockItem } from "./low-stock-item";
import type { MonthlyFlow } from "./monthly-flow";
import type { RecentSale } from "./recent-sale";
import type { RevenueMixItem } from "./revenue-mix-item";

export interface DashboardOverview {
	overview: FinancialOverview;
	monthlyFlow: MonthlyFlow[];
	revenueMix: RevenueMixItem[];
	accountsReceivable: AccountReceivable[];
	recentSales: RecentSale[];
	lowStock: LowStockItem[];
}
