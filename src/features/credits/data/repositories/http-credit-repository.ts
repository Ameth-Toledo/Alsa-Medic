import { unwrap, unwrapEmpty } from "../../../../core/http/api-error";
import type { HttpClient } from "../../../../core/http/http-client";
import type { Credit } from "../../domain/models/credit";
import type { CreditInput } from "../../domain/models/credit-input";
import type { CreditPaymentInput } from "../../domain/models/credit-payment-input";
import type { CreditRepository } from "../../domain/repositories/credit-repository";
import type { CreditApi } from "../models/credit-api";

const BASE = "/api/v1/credits";
const url = (id: string) => `${BASE}/${encodeURIComponent(id)}`;

export function toCredit(api: CreditApi): Credit {
	return {
		id: api.id,
		number: api.number,
		folio: api.folio,
		creditor: api.creditor,
		calculationMethod: api.calculation_method,
		amount: api.amount,
		annualRate: api.annual_rate,
		termMonths: api.term_months,
		installment: api.installment,
		totalToPay: api.total_to_pay,
		totalInterest: api.total_interest,
		date: api.date,
		notes: api.notes ?? undefined,
		schedule: api.schedule.map((item) => ({
			number: item.number,
			dueDate: item.due_date,
			amount: item.amount,
			principal: item.principal,
			interest: item.interest,
			balance: item.balance,
		})),
		payments: api.payments.map((payment) => ({
			id: payment.id,
			date: payment.date,
			amount: payment.amount,
			principal: payment.principal,
			interest: payment.interest,
			method: payment.method,
			note: payment.note ?? undefined,
		})),
	};
}

export class HttpCreditRepository implements CreditRepository {
	constructor(private readonly http: HttpClient) {}

	async getCredits(): Promise<Credit[]> {
		// La API devuelve los créditos junto a un resumen que aquí se recalcula con las mismas reglas.
		const response = await this.http.get<{ credits: CreditApi[] }>(BASE);
		return unwrap(response, "No se pudieron cargar los créditos.").credits.map(toCredit);
	}

	async getCredit(id: string): Promise<Credit | undefined> {
		const response = await this.http.get<CreditApi>(url(id));
		if (!response.ok && response.status === 404) return undefined;
		return toCredit(unwrap(response, "No se pudo cargar el crédito."));
	}

	async createCredit(input: CreditInput): Promise<Credit> {
		const response = await this.http.post<{ credit: CreditApi } | CreditApi>(BASE, {
			creditor: input.creditor,
			calculation_method: input.calculationMethod,
			amount: input.amount,
			annual_rate: input.annualRate ?? null,
			fixed_total: input.fixedTotal ?? null,
			term_months: input.termMonths,
			date: input.date,
			notes: input.notes ?? null,
		});
		const body = unwrap(response, "No se pudo registrar el crédito.");

		return toCredit("credit" in body ? body.credit : body);
	}

	async registerPayment(creditId: string, input: CreditPaymentInput): Promise<Credit> {
		const response = await this.http.post<{ credit: CreditApi } | CreditApi>(`${url(creditId)}/payments`, {
			amount: input.amount,
			date: input.date,
			method: input.method,
			note: input.note ?? null,
		});
		const body = unwrap(response, "No se pudo registrar el pago.");

		return toCredit("credit" in body ? body.credit : body);
	}

	async deleteCredit(creditId: string): Promise<void> {
		unwrapEmpty(await this.http.delete(url(creditId)), "No se pudo eliminar el crédito.");
	}
}
