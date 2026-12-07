import { unwrap, unwrapEmpty } from "../../../../core/http/api-error";
import type { HttpClient } from "../../../../core/http/http-client";
import type { Quotation } from "../../domain/models/quotation";
import type { QuotationStatus } from "../../domain/models/quotation-status";
import type { SaveQuotationInput } from "../../domain/models/save-quotation-input";
import type { QuotationRepository } from "../../domain/repositories/quotation-repository";
import type { QuotationApi } from "../models/quotation-api";

const BASE = "/api/v1/quotations";
const url = (id: string) => `${BASE}/${encodeURIComponent(id)}`;

export function toQuotation(api: QuotationApi): Quotation {
	return {
		id: api.id,
		folio: api.folio,
		date: api.date,
		clientId: api.client_id ?? undefined,
		clientName: api.client_name,
		validityDays: api.validity_days,
		ivaRate: api.iva_rate,
		status: api.status,
		notes: api.notes ?? undefined,
		saleFolio: api.sale_folio ?? undefined,
		lines: api.lines.map((line) => ({
			description: line.description,
			quantity: line.quantity,
			unitPrice: line.unit_price,
			productId: line.product_id ?? undefined,
		})),
	};
}

function toBody(input: SaveQuotationInput) {
	return {
		date: input.date,
		client_id: input.clientId ?? null,
		client_name: input.clientName,
		validity_days: input.validityDays,
		iva_rate: input.ivaRate,
		status: input.status,
		notes: input.notes ?? null,
		lines: input.lines.map((line) => ({
			description: line.description,
			quantity: line.quantity,
			unit_price: line.unitPrice,
			product_id: line.productId ?? null,
		})),
	};
}

export class HttpQuotationRepository implements QuotationRepository {
	constructor(private readonly http: HttpClient) {}

	async getQuotations(): Promise<Quotation[]> {
		const response = await this.http.get<QuotationApi[]>(BASE);
		return unwrap(response, "No se pudieron cargar las cotizaciones.").map(toQuotation);
	}

	async getQuotation(id: string): Promise<Quotation | undefined> {
		const response = await this.http.get<QuotationApi>(url(id));
		if (!response.ok && response.status === 404) return undefined;
		return toQuotation(unwrap(response, "No se pudo cargar la cotización."));
	}

	async createQuotation(input: SaveQuotationInput): Promise<Quotation> {
		const response = await this.http.post<QuotationApi>(BASE, toBody(input));
		return toQuotation(unwrap(response, "No se pudo guardar la cotización."));
	}

	async updateQuotation(id: string, input: SaveQuotationInput): Promise<Quotation> {
		const response = await this.http.put<QuotationApi>(url(id), toBody(input));
		return toQuotation(unwrap(response, "No se pudo guardar la cotización."));
	}

	async changeStatus(id: string, status: QuotationStatus): Promise<Quotation> {
		const response = await this.http.patch<QuotationApi>(`${url(id)}/status`, { status });
		return toQuotation(unwrap(response, "No se pudo cambiar el estado."));
	}

	async deleteQuotation(id: string): Promise<void> {
		unwrapEmpty(await this.http.delete(url(id)), "No se pudo eliminar la cotización.");
	}
}

