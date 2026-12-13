import { ApiError, unwrap, unwrapEmpty } from "../../../../core/http/api-error";
import type { HttpClient } from "../../../../core/http/http-client";
import type { CreateSaleInput } from "../../domain/models/create-sale-input";
import type { CreditNoteReason } from "../../domain/models/credit-note-reason";
import type { RegisterCreditNoteInput } from "../../domain/models/register-credit-note-input";
import type { UpdateSalePaymentInput } from "../../domain/models/update-sale-payment-input";
import type { RegisterSalePaymentInput } from "../../domain/models/register-sale-payment-input";
import type { Sale } from "../../domain/models/sale";
import type { SalePaymentMethod } from "../../domain/models/sale-payment-method";
import type { SaleRepository } from "../../domain/repositories/sale-repository";
import type { SaleApi } from "../models/sale-api";

const PATH = "/api/v1/sales";
const saleUrl = (folio: string) => `${PATH}/${encodeURIComponent(folio)}`;

export function toSale(api: SaleApi): Sale {
	return {
		folio: api.folio,
		quotationFolio: api.quotation_folio ?? undefined,
		date: api.date,
		client: api.client,
		clientId: api.client_id,
		project: api.project ?? undefined,
		projectId: api.project_id ?? undefined,
		notes: api.notes ?? undefined,
		concepts: api.concepts.map((concept) => ({
			description: concept.description,
			type: concept.type,
			quantity: concept.quantity,
			unitPrice: concept.unit_price,
			productId: concept.product_id ?? undefined,
		})),
		total: api.total,
		paid: api.paid,
		payments: api.payments.map((payment) => ({
			id: payment.id,
			date: payment.date,
			amount: payment.amount,
			method: payment.method as SalePaymentMethod,
			reference: payment.reference ?? undefined,
			note: payment.note ?? undefined,
			projectId: payment.project_id ?? undefined,
			project: payment.project ?? undefined,
		})),
		creditNotes: api.credit_notes.map((note) => ({
			id: note.id,
			date: note.date,
			amount: note.amount,
			reason: note.reason as CreditNoteReason,
			note: note.note ?? undefined,
		})),
	};
}

/** Cuerpo que la API espera al crear o editar una venta. */
function toSaleBody(input: CreateSaleInput) {
	return {
		client_id: input.clientId,
		project_id: input.projectId ?? null,
		date: input.date,
		notes: input.notes ?? null,
		concepts: input.concepts.map((concept) => ({
			description: concept.description,
			type: concept.type,
			quantity: concept.quantity,
			unit_price: concept.unitPrice,
			product_id: concept.productId ?? null,
		})),
	};
}

export class HttpSaleRepository implements SaleRepository {
	constructor(private readonly http: HttpClient) {}

	async getSales(): Promise<Sale[]> {
		const response = await this.http.get<SaleApi[]>(PATH);
		return unwrap(response, "No se pudieron cargar las ventas.").map(toSale);
	}

	async getSaleByFolio(folio: string): Promise<Sale | undefined> {
		const response = await this.http.get<SaleApi>(saleUrl(folio));
		if (response.status === 404) return undefined;

		return toSale(unwrap(response, "No se pudo cargar la venta."));
	}

	async createSale(input: CreateSaleInput): Promise<Sale> {
		if (!input.clientId) throw new ApiError(400, "Selecciona un cliente registrado.");

		const response = await this.http.post<SaleApi>(PATH, toSaleBody(input));

		return toSale(unwrap(response, "No se pudo crear la venta."));
	}

	async updateSale(folio: string, input: CreateSaleInput): Promise<Sale> {
		if (!input.clientId) throw new ApiError(400, "Selecciona un cliente registrado.");

		const response = await this.http.put<SaleApi>(saleUrl(folio), toSaleBody(input));

		return toSale(unwrap(response, "No se pudo guardar la venta."));
	}

	async createSaleFromQuotation(quotationId: string, date: string): Promise<Sale> {
		const response = await this.http.post<SaleApi>(`${PATH}/from-quotation`, {
			quotation_id: quotationId,
			date,
		});

		return toSale(unwrap(response, "No se pudo convertir la cotización en venta."));
	}

	async registerPayment(input: RegisterSalePaymentInput): Promise<Sale> {
		const response = await this.http.post<{ sale: SaleApi }>(`${saleUrl(input.folio)}/payments`, {
			amount: input.amount,
			date: input.date,
			method: input.method,
			reference: input.reference ?? null,
			note: input.note ?? null,
			project_id: input.projectId ?? null,
		});

		return toSale(unwrap(response, "No se pudo registrar el abono.").sale);
	}

	async updatePayment(input: UpdateSalePaymentInput): Promise<Sale> {
		const response = await this.http.put<SaleApi>(`${saleUrl(input.folio)}/payments/${encodeURIComponent(input.paymentId)}`, {
			amount: input.amount,
			date: input.date,
			method: input.method,
			reference: input.reference ?? null,
			note: input.note ?? null,
			project_id: input.projectId ?? null,
		});

		return toSale(unwrap(response, "No se pudo guardar el abono."));
	}

	async registerCreditNote(input: RegisterCreditNoteInput): Promise<Sale> {
		const response = await this.http.post<{ sale: SaleApi }>(`${saleUrl(input.folio)}/credit-notes`, {
			amount: input.amount,
			date: input.date,
			reason: input.reason,
			note: input.note ?? null,
		});

		return toSale(unwrap(response, "No se pudo registrar la nota de crédito.").sale);
	}

	async deleteSale(folio: string): Promise<void> {
		unwrapEmpty(await this.http.delete(saleUrl(folio)), "No se pudo eliminar la venta.");
	}
}
