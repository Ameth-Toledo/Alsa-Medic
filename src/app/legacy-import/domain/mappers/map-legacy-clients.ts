import type { Client } from "../../../../features/clients/domain/models/client";
import { cleanText } from "../clean-text";
import { getFolioNumber } from "../get-folio-number";
import type { LegacyClient } from "../models/legacy-client";

export function mapLegacyClients(clients: LegacyClient[]): Client[] {
	return clients.map((client, index) => ({
		id: client.id,
		number: getFolioNumber(client.folio, index + 1),
		name: client.name.trim(),
		contact: cleanText(client.contact),
		phone: cleanText(client.phone),
		email: cleanText(client.email),
		rfc: cleanText(client.rfc),
		address: cleanText(client.addr),
		notes: cleanText(client.notes),
	}));
}
