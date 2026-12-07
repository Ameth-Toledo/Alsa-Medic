import { unwrap } from "../../../../core/http/api-error";
import type { HttpClient } from "../../../../core/http/http-client";
import { withQuery } from "../../../../core/http/with-query";
import type { TaxesOverview } from "../../domain/models/taxes-overview";
import type { TaxPeriod } from "../../domain/models/tax-period";
import type { TaxesRepository } from "../../domain/repositories/taxes-repository";
import type { TaxesApiResponse } from "../models/taxes-api-response";

export class HttpTaxesRepository implements TaxesRepository {
	constructor(private readonly http: HttpClient) {}

	async getTaxes(period: TaxPeriod, today: string): Promise<TaxesOverview> {
		const response = await this.http.get<TaxesApiResponse>(withQuery("/api/v1/taxes", { period, today }));
		const data = unwrap(response, "No se pudieron cargar los impuestos.");

		return {
			period: data.period,
			purchases: data.purchases.map((purchase) => ({
				id: purchase.id,
				date: purchase.date,
				supplierName: purchase.supplier,
				concept: purchase.concept,
				subtotal: purchase.subtotal,
				shipping: purchase.shipping,
				iva: purchase.iva,
				ivaWithheld: purchase.iva_withheld,
				isrWithheld: purchase.isr_withheld,
				total: purchase.total,
			})),
			totals: {
				subtotal: data.totals.subtotal,
				shipping: data.totals.shipping,
				iva: data.totals.iva,
				ivaWithheld: data.totals.iva_withheld,
				isrWithheld: data.totals.isr_withheld,
				totalWithheld: data.totals.total_withheld,
				total: data.totals.total,
			},
		};
	}
}
