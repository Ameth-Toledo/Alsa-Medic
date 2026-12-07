import { unwrap } from "../../../../core/http/api-error";
import type { HttpClient } from "../../../../core/http/http-client";
import { withQuery } from "../../../../core/http/with-query";
import type { BankOverview } from "../../domain/models/bank-overview";
import type { BankRepository } from "../../domain/repositories/bank-repository";
import type { BankApiResponse } from "../models/bank-api-response";

export class HttpBankRepository implements BankRepository {
	constructor(private readonly http: HttpClient) {}

	async getBank(today: string): Promise<BankOverview> {
		const response = await this.http.get<BankApiResponse>(withQuery("/api/v1/bank", { today }));
		const data = unwrap(response, "No se pudo cargar Bancos.");

		return {
			totals: data.totals,
			creditIncome: data.credit_income,
			creditPayments: data.credit_payments,
			inventoryCost: data.inventory_cost,
			cashFlow: data.cash_flow,
			trend: {
				income: data.trend.income,
				expense: data.trend.expense,
				net: data.trend.net,
				netChange: data.trend.net_change,
				series: data.trend.series,
			},
			recent: data.recent.map((movement) => ({
				id: movement.id,
				number: movement.number,
				date: movement.date,
				type: movement.type,
				amount: movement.amount,
				category: movement.category,
				concept: movement.concept,
				code: movement.folio,
			})),
		};
	}
}
