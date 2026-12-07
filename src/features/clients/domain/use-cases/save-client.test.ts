import { describe, expect, it } from "vitest";
import type { Client } from "../models/client";
import type { ClientForm } from "../models/client-form";
import type { ClientInput } from "../models/client-input";
import type { ClientRepository } from "../repositories/client-repository";
import { SaveClientUseCase } from "./save-client";

const current: Client = { id: "uuid-1", number: 1, name: "Cliente", address: "Av. Central 100" };

const form: ClientForm = {
	name: "  Nuevo cliente  ",
	contact: "  Laura  ",
	phone: "",
	email: "",
	rfc: " cdn210903gh4 ",
	address: "Av. Central 100",
	notes: "",
};

function setup() {
	const calls: { action: "create" | "update"; id?: string; input: ClientInput }[] = [];
	const repository: ClientRepository = {
		getClients: async () => [current],
		createClient: async (input) => {
			calls.push({ action: "create", input });
			return { id: "uuid-2", number: 2, ...input };
		},
		updateClient: async (id, input) => {
			calls.push({ action: "update", id, input });
			return { id, number: 1, ...input };
		},
	};

	return { useCase: new SaveClientUseCase(repository), calls };
}

describe("guardar cliente", () => {
	it("limpia espacios, guarda el RFC en mayúsculas y deja que la API asigne id y número", async () => {
		const { useCase, calls } = setup();

		const saved = await useCase.execute(form);

		expect(calls).toEqual([
			{
				action: "create",
				input: {
					name: "Nuevo cliente",
					contact: "Laura",
					phone: undefined,
					email: undefined,
					rfc: "CDN210903GH4",
					address: "Av. Central 100",
					notes: undefined,
				},
			},
		]);
		expect(saved).toMatchObject({ id: "uuid-2", number: 2 });
	});

	it("actualiza el cliente existente por su id al editar", async () => {
		const { useCase, calls } = setup();

		const saved = await useCase.execute(form, current);

		expect(calls).toHaveLength(1);
		expect(calls[0]).toMatchObject({ action: "update", id: "uuid-1" });
		expect(saved).toMatchObject({ id: "uuid-1", number: 1 });
	});

	it("propaga el error de la API sin tragárselo", async () => {
		const useCase = new SaveClientUseCase({
			getClients: async () => [],
			createClient: async () => {
				throw new Error("ya existe");
			},
			updateClient: async () => current,
		});

		await expect(useCase.execute(form)).rejects.toThrow("ya existe");
	});
});
