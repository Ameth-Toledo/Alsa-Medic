import type { CleaningContext } from "../models/cleaning-context";
import type { LegacyClient } from "../models/legacy-client";
import type { LegacySupplier } from "../models/legacy-supplier";
import { cleanContact } from "./clean-contact";
import { tidyText } from "./tidy-text";

export function cleanLegacyClients(clients: LegacyClient[], context: CleaningContext): LegacyClient[] {
	const names = new Set<string>();
	return clients.map((client) => {
		const cleaned = cleanContact(client, context);
		const key = cleaned.name.toLowerCase();
		if (names.has(key)) context.warn(`Cliente repetido: ${cleaned.name}. Revisa si hay que unirlos.`);
		names.add(key);
		return { ...cleaned, addr: tidyText(client.addr, context, { max: 300 }) };
	});
}

export function cleanLegacySuppliers(suppliers: LegacySupplier[], context: CleaningContext): LegacySupplier[] {
	const names = new Set<string>();
	return suppliers.map((supplier) => {
		const cleaned = cleanContact(supplier, context);
		const key = cleaned.name.toLowerCase();
		if (names.has(key)) context.warn(`Proveedor repetido: ${cleaned.name}. Revisa si hay que unirlos.`);
		names.add(key);
		return cleaned;
	});
}
