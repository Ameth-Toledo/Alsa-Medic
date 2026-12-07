export interface DashboardApiResponse {
	overview: {
		banks: number;
		receivables: number;
		payables: number;
		credits: number;
		inventory: number;
		invested_historical: number;
		clients_count: number;
		suppliers_count: number;
		projected_available: number;
		patrimony: number;
		utilities: number;
	};
	monthly_flow: { key: string; month: string; income: number; expenses: number }[];
	revenue_mix: { category: "Productos" | "Servicios"; value: number }[];
	accounts_receivable: { client_id: string; client: string; balance: number }[];
	recent_sales: { folio: string; client: string; total: number; balance: number; status: "Pendiente" | "Pagado" }[];
	low_stock: { id: string; name: string; stock: number; minimum: number }[];
}
