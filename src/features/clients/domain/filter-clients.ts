import { normalizeText } from "../../../core/lib/text";
import type { Client } from "./models/client";

export function filterClients(clients: Client[], query: string) {
	const text = normalizeText(query);

	return clients.filter(
		(client) =>
			!text ||
			normalizeText(
				[
					client.name,
					client.contact,
					client.email,
					client.phone,
					client.rfc,
				].join(" "),
			).includes(text),
	);
}
