import { describe, expect, it } from "vitest";
import type { Client } from "../models/client";
import type { ClientAccountSale } from "../models/client-account-sale";
import type { ClientPaymentInput } from "../models/client-payment-input";
import type { ClientAccountPort } from "../repositories/client-account-port";
import type { ClientRepository } from "../repositories/client-repository";
import { GetClientDetailUseCase } from "./get-client-detail";
import { RegisterClientPaymentUseCase } from "./register-client-payment";

const client: Client = { id: "c1", number: 1, name: "Clínica" };
const sale: ClientAccountSale = {
	folio: "VTA-0001",
	date: "2026-10-01",
	total: 1000,
	paid: 400,
	credited: 0,
	balance: 600,
	payments: [{ id: "a1", date: "2026-10-05", amount: 400, method: "Efectivo" }],
	creditNotes: [],
};

function ports() {
	const registered: ClientPaymentInput[] = [];
	const account: ClientAccountPort = {
		getSalesByClient: async () => [sale],
		registerPayment: async (input) => {
			registered.push(input);
		},
		getProjects: async () => [],
	};
	const clients = { getClients: async () => [client] } as unknown as ClientRepository;

	return { account, clients, registered };
}

describe("detalle del cliente", () => {
	it("junta sus ventas, cifras, abonos y estado de cuenta", async () => {
		const { account, clients } = ports();

		const detail = await new GetClientDetailUseCase(clients, account).execute("c1");

		expect(detail?.client.name).toBe("Clínica");
		expect(detail?.figures).toMatchObject({ billed: 1000, paid: 400, balance: 600, progress: 40 });
		expect(detail?.payments).toEqual([expect.objectContaining({ id: "a1", saleFolio: "VTA-0001" })]);
		expect(detail?.statement.map((entry) => entry.balance)).toEqual([1000, 600]);
		expect(detail?.pendingSales.map((item) => item.folio)).toEqual(["VTA-0001"]);
	});

	it("devuelve undefined si el cliente no existe", async () => {
		const { account, clients } = ports();

		expect(await new GetClientDetailUseCase(clients, account).execute("nada")).toBeUndefined();
	});
});

describe("registrar un abono desde el cliente", () => {
	it("limpia el monto y la referencia antes de enviarlo", async () => {
		const { account, registered } = ports();

		await new RegisterClientPaymentUseCase(account).execute({
			saleFolio: "VTA-0001",
			amount: 100.004,
			date: "2026-10-10",
			method: "Efectivo",
			reference: "  R-1 ",
		});

		expect(registered).toEqual([
			{ saleFolio: "VTA-0001", amount: 100, date: "2026-10-10", method: "Efectivo", reference: "R-1" },
		]);
	});

	it("rechaza montos en 0, sin venta o sin fecha, sin llamar a la API", async () => {
		const { account, registered } = ports();
		const useCase = new RegisterClientPaymentUseCase(account);
		const base = { saleFolio: "VTA-0001", amount: 50, date: "2026-10-10", method: "Efectivo" };

		await expect(useCase.execute({ ...base, amount: 0 })).rejects.toThrow(/mayor a 0/);
		await expect(useCase.execute({ ...base, saleFolio: "" })).rejects.toThrow(/venta/);
		await expect(useCase.execute({ ...base, date: "" })).rejects.toThrow(/fecha/);
		expect(registered).toHaveLength(0);
	});
});
