import { describe, expect, it } from "vitest";
import { createRecordingHttpClient, failure, ok } from "../../../../core/http/recording-http-client";
import { HttpClientSalesAdapter } from "./http-client-sales-adapter";
import { HttpClientsRepository } from "./http-clients-repository";

const api = { id: "uuid-1", number: 3, name: "Clínica", contact: "Laura", phone: null, rfc: "ABC010101AB1" };

describe("HttpClientsRepository", () => {
	it("lista clientes y convierte los campos nulos en indefinidos", async () => {
		const { http, calls } = createRecordingHttpClient(() => ok([api]));

		const clients = await new HttpClientsRepository(http).getClients();

		expect(calls).toEqual([{ method: "GET", path: "/api/v1/clients" }]);
		expect(clients).toEqual([
			{
				id: "uuid-1",
				number: 3,
				name: "Clínica",
				contact: "Laura",
				phone: undefined,
				email: undefined,
				rfc: "ABC010101AB1",
				address: undefined,
				notes: undefined,
			},
		]);
	});

	it("crea con POST y manda null en los campos vacíos", async () => {
		const { http, calls } = createRecordingHttpClient(() => ok(api, 201));

		await new HttpClientsRepository(http).createClient({ name: "Clínica", contact: "Laura" });

		expect(calls).toEqual([
			{
				method: "POST",
				path: "/api/v1/clients",
				body: { name: "Clínica", contact: "Laura", phone: null, email: null, rfc: null, address: null, notes: null },
			},
		]);
	});

	it("actualiza con PUT al id del cliente", async () => {
		const { http, calls } = createRecordingHttpClient(() => ok(api));

		await new HttpClientsRepository(http).updateClient("a/b", { name: "Nuevo" });

		expect(calls[0]).toMatchObject({ method: "PUT", path: "/api/v1/clients/a%2Fb" });
	});

	it("propaga el mensaje de la API, por ejemplo un nombre repetido", async () => {
		const { http } = createRecordingHttpClient(() => failure(409, "ya existe un cliente con ese nombre"));

		await expect(new HttpClientsRepository(http).createClient({ name: "Clínica" })).rejects.toThrow(
			"ya existe un cliente con ese nombre",
		);
	});
});

describe("HttpClientSalesAdapter", () => {
	it("toma cliente, total y saldo de las ventas de la API", async () => {
		const { http, calls } = createRecordingHttpClient(() =>
			ok([{ client_id: "uuid-1", client: "Clínica", total: 1000, balance: 600, folio: "VTA-0001" }]),
		);

		await expect(new HttpClientSalesAdapter(http).getSales()).resolves.toEqual([
			{ clientId: "uuid-1", clientName: "Clínica", total: 1000, balance: 600 },
		]);
		expect(calls).toEqual([{ method: "GET", path: "/api/v1/sales" }]);
	});
});
