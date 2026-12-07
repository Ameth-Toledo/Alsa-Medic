import { unwrap } from "../../../../core/http/api-error";
import type { HttpClient } from "../../../../core/http/http-client";
import type { Client } from "../../domain/models/client";
import type { ClientInput } from "../../domain/models/client-input";
import type { ClientRepository } from "../../domain/repositories/client-repository";
import type { ClientApi, ClientApiInput } from "../models/client-api";

const PATH = "/api/v1/clients";

function toClient(api: ClientApi): Client {
	return {
		id: api.id,
		number: api.number,
		name: api.name,
		contact: api.contact ?? undefined,
		phone: api.phone ?? undefined,
		email: api.email ?? undefined,
		rfc: api.rfc ?? undefined,
		address: api.address ?? undefined,
		notes: api.notes ?? undefined,
	};
}

function toBody(input: ClientInput): ClientApiInput {
	return {
		name: input.name,
		contact: input.contact ?? null,
		phone: input.phone ?? null,
		email: input.email ?? null,
		rfc: input.rfc ?? null,
		address: input.address ?? null,
		notes: input.notes ?? null,
	};
}

export class HttpClientsRepository implements ClientRepository {
	constructor(private readonly http: HttpClient) {}

	async getClients(): Promise<Client[]> {
		const response = await this.http.get<ClientApi[]>(PATH);
		return unwrap(response, "No se pudieron cargar los clientes.").map(toClient);
	}

	async createClient(input: ClientInput): Promise<Client> {
		const response = await this.http.post<ClientApi>(PATH, toBody(input));
		return toClient(unwrap(response, "No se pudo guardar el cliente."));
	}

	async updateClient(id: string, input: ClientInput): Promise<Client> {
		const response = await this.http.put<ClientApi>(`${PATH}/${encodeURIComponent(id)}`, toBody(input));
		return toClient(unwrap(response, "No se pudo guardar el cliente."));
	}
}
