import type { Client } from "../models/client";
import type { ClientForm } from "../models/client-form";
import type { ClientRepository } from "../repositories/client-repository";

export class SaveClientUseCase {
	constructor(private readonly repository: ClientRepository) {}

	/** Recibe un formulario ya validado; crea o actualiza el cliente. */
	execute(form: ClientForm, current?: Client): Client {
		const nextNumber =
			Math.max(0, ...this.repository.getClients().map((item) => item.number)) +
			1;

		const client: Client = {
			id: current?.id ?? `cli-${nextNumber}`,
			number: current?.number ?? nextNumber,
			name: form.name.trim(),
			contact: form.contact.trim() || undefined,
			phone: form.phone.trim() || undefined,
			email: form.email.trim() || undefined,
			rfc: form.rfc.trim().toUpperCase() || undefined,
			address: form.address.trim() || undefined,
			notes: form.notes.trim() || undefined,
		};

		this.repository.saveClient(client);
		return client;
	}
}
