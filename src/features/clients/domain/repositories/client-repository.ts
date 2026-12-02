import type { Client } from "../models/client";

export interface ClientRepository {
	getClients(): Client[];
	saveClient(client: Client): void;
}
