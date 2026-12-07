import { unwrap } from "../../../../core/http/api-error";
import type { HttpClient } from "../../../../core/http/http-client";
import type { ProjectClientOption } from "../../domain/models/project-client-option";
import type { ProjectClientsPort } from "../../domain/repositories/project-clients-port";

export class HttpProjectClientsAdapter implements ProjectClientsPort {
	constructor(private readonly http: HttpClient) {}

	async getClients(): Promise<ProjectClientOption[]> {
		const response = await this.http.get<ProjectClientOption[]>("/api/v1/clients");
		const clients = unwrap(response, "No se pudieron cargar los clientes.");

		return clients.map(({ id, name }) => ({ id, name })).sort((a, b) => a.name.localeCompare(b.name, "es"));
	}
}
