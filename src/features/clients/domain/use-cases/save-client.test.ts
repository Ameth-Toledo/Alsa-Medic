import { describe, expect, it } from "vitest";
import type { Client } from "../models/client";
import type { ClientForm } from "../models/client-form";
import type { ClientRepository } from "../repositories/client-repository";
import { SaveClientUseCase } from "./save-client";

const current: Client = {
	id: "cli-1",
	number: 1,
	name: "Cliente",
	address: "Av. Central 100",
};

const form: ClientForm = {
	name: "  Nuevo cliente  ",
	contact: "  Laura  ",
	phone: "",
	email: "",
	rfc: " cdn210903gh4 ",
	address: "Av. Central 100",
	notes: "",
};

const repository: ClientRepository = {
	getClients: () => [current],
	saveClient: () => {},
};

describe("guardar cliente", () => {
	it("limpia espacios, guarda el RFC en mayúsculas y asigna el siguiente id", () => {
		const saved = new SaveClientUseCase(repository).execute(form);

		expect(saved).toMatchObject({
			id: "cli-2",
			number: 2,
			name: "Nuevo cliente",
			contact: "Laura",
			rfc: "CDN210903GH4",
		});
	});

	it("conserva id, número y dirección al editar", () => {
		const saved = new SaveClientUseCase(repository).execute(form, current);

		expect(saved).toMatchObject({
			id: "cli-1",
			number: 1,
			address: "Av. Central 100",
		});
	});
});
