import { unwrap } from "../../../../core/http/api-error";
import type { HttpClient } from "../../../../core/http/http-client";
import type { ProjectSale } from "../../domain/models/project-sale";
import type { ProjectSalesPort } from "../../domain/repositories/project-sales-port";
import type { SaleApiSummary } from "../models/project-api";

/** Toma de `GET /sales` lo que Proyectos necesita; el saldo ya viene calculado por la API. */
export class HttpProjectSalesAdapter implements ProjectSalesPort {
	constructor(private readonly http: HttpClient) {}

	async getSales(): Promise<ProjectSale[]> {
		const response = await this.http.get<SaleApiSummary[]>("/api/v1/sales");

		return unwrap(response, "No se pudieron cargar las ventas.").map((sale) => ({
			folio: sale.folio,
			date: sale.date,
			client: sale.client,
			projectId: sale.project_id ?? undefined,
			projectName: sale.project ?? undefined,
			total: sale.total,
			paid: sale.paid,
			balance: sale.balance,
		}));
	}
}
