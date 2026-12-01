import { createLocalStorageCollection } from "../../../../core/lib/local-storage-collection";
import type { Client } from "../../domain/models/client";
import type { ClientRepository } from "../../domain/repositories/client-repository";
import { seedClients } from "../constants/seed-clients";

const collection = createLocalStorageCollection<Client>(
	"alsa-medic-clients",
	seedClients,
);

export const localStorageClientRepository: ClientRepository = {
	getClients: () => collection.read(),

	saveClient: (client) => {
		const clients = collection.read();
		const exists = clients.some((item) => item.id === client.id);
		collection.write(
			exists
				? clients.map((item) => (item.id === client.id ? client : item))
				: [...clients, client],
		);
	},
};
