import { unwrap } from "../../../../core/http/api-error";
import type { HttpClient } from "../../../../core/http/http-client";
import type { ClientSale } from "../../domain/models/client-sale";
import type { ClientSalesPort } from "../../domain/repositories/client-sales-port";
import type { SaleSummaryApi } from "../models/client-api";

/** Toma de `GET /sales` lo que Clientes necesita; el saldo ya viene calculado por la API. */
export class HttpClientSalesAdapter implements ClientSalesPort {
	constructor(private readonly http: HttpClient) {}

	async getSales(): Promise<ClientSale[]> {
		const response = await this.http.get<SaleSummaryApi[]>("/api/v1/sales");
		const sales = unwrap(response, "No se pudieron cargar las ventas.");

		return sales.map((sale) => ({
			clientId: sale.client_id,
			clientName: sale.client,
			total: sale.total,
			balance: sale.balance,
		}));
	}
}
