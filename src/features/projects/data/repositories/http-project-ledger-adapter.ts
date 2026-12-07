import { unwrap } from "../../../../core/http/api-error";
import type { HttpClient } from "../../../../core/http/http-client";
import { withQuery } from "../../../../core/http/with-query";
import type { ProjectMovement } from "../../domain/models/project-movement";
import type { ProjectLedgerPort } from "../../domain/repositories/project-ledger-port";
import type { TransactionApiSummary } from "../models/project-api";

/** Movimientos del libro que pertenecen a un proyecto; el filtro lo hace la API. */
export class HttpProjectLedgerAdapter implements ProjectLedgerPort {
	constructor(private readonly http: HttpClient) {}

	async getMovements(projectId: string): Promise<ProjectMovement[]> {
		const response = await this.http.get<TransactionApiSummary[]>(
			withQuery("/api/v1/transactions", { project_id: projectId }),
		);

		return unwrap(response, "No se pudieron cargar los movimientos.").map((item) => ({
			id: item.id,
			number: item.number,
			date: item.date,
			type: item.type,
			amount: item.amount,
			concept: item.concept,
			category: item.category,
			automatic: item.automatic,
			projectId: item.project_id ?? undefined,
			projectName: item.project ?? undefined,
		}));
	}
}
