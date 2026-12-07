import type { Client } from "../models/client";
import type { ClientInput } from "../models/client-input";

export interface ClientRepository {
	getClients(): Promise<Client[]>;
	createClient(input: ClientInput): Promise<Client>;
	updateClient(id: string, input: ClientInput): Promise<Client>;
}
