import { unwrap } from "../../../../core/http/api-error";
import type { HttpClient } from "../../../../core/http/http-client";
import { withQuery } from "../../../../core/http/with-query";
import type { DashboardOverview } from "../../domain/models/dashboard-overview";
import type { DashboardRepository } from "../../domain/repositories/dashboard-repository";
import type { DashboardApiResponse } from "../models/dashboard-api-response";

export class HttpDashboardRepository implements DashboardRepository {
	constructor(private readonly http: HttpClient) {}

	async getDashboard(today: string): Promise<DashboardOverview> {
		const response = await this.http.get<DashboardApiResponse>(withQuery("/api/v1/dashboard", { today }));
		const data = unwrap(response, "No se pudo cargar el tablero.");
		const { overview } = data;

		return {
			overview: {
				banks: overview.banks,
				receivables: overview.receivables,
				payables: overview.payables,
				credits: overview.credits,
				inventory: overview.inventory,
				investedHistorical: overview.invested_historical,
				clientsCount: overview.clients_count,
				suppliersCount: overview.suppliers_count,
				projectedAvailable: overview.projected_available,
				patrimony: overview.patrimony,
				utilities: overview.utilities,
			},
			monthlyFlow: data.monthly_flow.map(({ month, income, expenses }) => ({ month, income, expenses })),
			revenueMix: data.revenue_mix,
			accountsReceivable: data.accounts_receivable.map((item) => ({ cliente: item.client, saldo: item.balance })),
			recentSales: data.recent_sales.map((sale) => ({
				folio: sale.folio,
				cliente: sale.client,
				total: sale.total,
				saldo: sale.balance,
				estado: sale.status,
			})),
			lowStock: data.low_stock.map(({ name, stock, minimum }) => ({ name, stock, minimum })),
		};
	}
}
