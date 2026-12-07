import type { Client } from "../models/client";
import type { ClientForm } from "../models/client-form";
import type { ClientInput } from "../models/client-input";
import type { ClientRepository } from "../repositories/client-repository";

/** Limpia espacios y deja vacíos como `undefined`; el RFC siempre en mayúsculas. */
export function buildClientInput(form: ClientForm): ClientInput {
	return {
		name: form.name.trim(),
		contact: form.contact.trim() || undefined,
		phone: form.phone.trim() || undefined,
		email: form.email.trim() || undefined,
		rfc: form.rfc.trim().toUpperCase() || undefined,
		address: form.address.trim() || undefined,
		notes: form.notes.trim() || undefined,
	};
}

export class SaveClientUseCase {
	constructor(private readonly repository: ClientRepository) {}

	/** Recibe un formulario ya validado; crea o actualiza el cliente. El id y el número los asigna la API. */
	execute(form: ClientForm, current?: Client): Promise<Client> {
		const input = buildClientInput(form);

		return current
			? this.repository.updateClient(current.id, input)
			: this.repository.createClient(input);
	}
}
