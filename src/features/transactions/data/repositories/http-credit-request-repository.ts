import { unwrapEmpty } from "../../../../core/http/api-error";
import type { HttpClient } from "../../../../core/http/http-client";
import type { CreditRequest } from "../../domain/models/credit-request";
import type { CreditRequestRepository } from "../../domain/repositories/credit-request-repository";

/** Alta de un crédito desde el libro: el único camino es `POST /credits`. */
export class HttpCreditRequestRepository implements CreditRequestRepository {
	constructor(private readonly http: HttpClient) {}

	async createCredit(request: CreditRequest): Promise<void> {
		const response = await this.http.post("/api/v1/credits", {
			creditor: request.lender,
			calculation_method: "rate",
			amount: request.amount,
			annual_rate: request.annualRate,
			term_months: request.termMonths,
			date: request.date,
		});

		unwrapEmpty(response, "No se pudo registrar el crédito.");
	}
}
