import { describe, expect, it } from "vitest";
import { filterClients } from "./filter-clients";
import type { Client } from "./models/client";

const clients: Client[] = [
	{
		id: "cli-1",
		number: 1,
		name: "Clínica San Rafael",
		contact: "María Fernanda Ríos",
		phone: "33 2000 3040",
		email: "cobranza@clinicasanrafael.example",
		rfc: "CSR120418CD2",
	},
	{
		id: "cli-2",
		number: 2,
		name: "Hospital General",
		contact: "Jorge Medina",
		phone: "81 3000 4050",
		email: "compras@hospitalgeneral.example",
		rfc: "HGE990726EF3",
	},
];

describe("filtro de clientes", () => {
	it("busca por nombre sin distinguir acentos ni mayúsculas", () => {
		expect(filterClients(clients, "clinica")).toEqual([clients[0]]);
	});

	it("busca por contacto, correo, teléfono y RFC", () => {
		expect(filterClients(clients, "jorge")).toEqual([clients[1]]);
		expect(filterClients(clients, "cobranza@")).toEqual([clients[0]]);
		expect(filterClients(clients, "4050")).toEqual([clients[1]]);
		expect(filterClients(clients, "CSR120418")).toEqual([clients[0]]);
	});

	it("devuelve todos los clientes cuando la búsqueda está vacía", () => {
		expect(filterClients(clients, "  ")).toEqual(clients);
	});
});
