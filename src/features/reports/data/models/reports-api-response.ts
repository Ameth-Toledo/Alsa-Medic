export interface ReportsApiResponse {
	business_name: string;
	income_statement: {
		income: number;
		expenses: number;
		profit: number;
		margin: number;
		movement_count: number;
	};
	financial_position: { receivables: number; payables: number; inventory: number; net: number };
	monthly_flow: { key: string; month: string; income: number; expenses: number }[];
	flow_ticks: number[];
	income_categories: { category: string; amount: number }[];
	expense_categories: { category: string; amount: number }[];
	project_performance: {
		project_id: string;
		number: number;
		name: string;
		kind: string;
		billed: number;
		collected: number;
		expenses: number;
		profit: number;
	}[];
}
