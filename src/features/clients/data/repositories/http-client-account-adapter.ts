import { unwrap, unwrapEmpty } from "../../../../core/http/api-error";
import type { HttpClient } from "../../../../core/http/http-client";
import { isSameEntity } from "../../../../core/lib/is-same-entity";
import type { Client } from "../../domain/models/client";
import type { ClientAccountSale } from "../../domain/models/client-account-sale";
import type { ClientPaymentProject } from "../../domain/models/client-payment-project";
import type { ClientPaymentInput } from "../../domain/models/client-payment-input";
import type { ClientAccountPort } from "../../domain/repositories/client-account-port";
import type { SaleAccountApi } from "../models/client-account-api";

const SALES = "/api/v1/sales";

/** Toma de `GET /sales` las ventas del cliente y registra sus abonos con `POST /sales/:folio/payments`. */
export class HttpClientAccountAdapter implements ClientAccountPort {
	constructor(private readonly http: HttpClient) {}

	async getSalesByClient(client: Pick<Client, "id" | "name">): Promise<ClientAccountSale[]> {
		const sales = unwrap(await this.http.get<SaleAccountApi[]>(SALES), "No se pudieron cargar las ventas.");

		return sales
			.filter((sale) => isSameEntity(client, { id: sale.client_id, name: sale.client }))
			.map((sale) => ({
				folio: sale.folio,
				date: sale.date,
				total: sale.total,
				paid: sale.paid,
				credited: sale.credited ?? 0,
				balance: sale.balance,
				payments: sale.payments.map((payment) => ({
					id: payment.id,
					date: payment.date,
					amount: payment.amount,
					method: payment.method,
					reference: payment.reference ?? undefined,
				})),
				creditNotes: sale.credit_notes.map((note) => ({
					id: note.id,
					date: note.date,
					amount: note.amount,
					reason: note.reason,
				})),
			}));
	}

	async getProjects(): Promise<ClientPaymentProject[]> {
		const response = await this.http.get<{ id: string; name: string }[]>("/api/v1/projects");

		return unwrap(response, "No se pudieron cargar los proyectos.").map(({ id, name }) => ({ id, name }));
	}

	async registerPayment(input: ClientPaymentInput): Promise<void> {
		const response = await this.http.post(`${SALES}/${encodeURIComponent(input.saleFolio)}/payments`, {
			amount: input.amount,
			date: input.date,
			method: input.method,
			reference: input.reference ?? null,
			note: null,
			project_id: input.projectId ?? null,
		});

		unwrapEmpty(response, "No se pudo registrar el abono.");
	}
}
