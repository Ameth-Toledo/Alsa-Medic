export interface BankMovementApi {
	id: string;
	number: number;
	folio: string;
	date: string;
	type: "Ingreso" | "Egreso";
	amount: number;
	category: string;
	concept: string;
}

export interface BankApiResponse {
	totals: { income: number; expense: number; balance: number };
	credit_income: number;
	credit_payments: number;
	inventory_cost: number;
	cash_flow: { key: string; income: number; expense: number }[];
	trend: {
		income: number;
		expense: number;
		net: number;
		net_change: number | null;
		series: number[];
	};
	recent: BankMovementApi[];
}
