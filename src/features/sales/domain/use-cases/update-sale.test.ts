import { describe, expect, it } from "vitest";
import type { CreateSaleInput } from "../models/create-sale-input";
import type { Sale } from "../models/sale";
import type { SaleRepository } from "../repositories/sale-repository";
import { UpdateSaleUseCase } from "./update-sale";

const sale: Sale = {
	folio: "VTA-0010",
	date: "2026-12-01",
	client: "Clínica",
	clientId: "c1",
	concepts: [{ description: "Guantes", type: "Producto", quantity: 4, unitPrice: 100, productId: "p1" }],
	total: 400,
	paid: 250,
	payments: [{ id: "a1", date: "2026-12-02", amount: 250, method: "Efectivo" }],
	creditNotes: [{ id: "n1", date: "2026-12-03", amount: 50, reason: "Descuento" }],
};

function input(unitPrice: number): CreateSaleInput {
	return {
		client: "Clínica",
		clientId: "c1",
		date: "2026-12-05",
		concepts: [{ description: "Guantes", type: "Producto", quantity: 2, unitPrice, productId: "p1" }],
	};
}

function repository() {
	const saved: { folio: string; input: CreateSaleInput }[] = [];
	const repo = {
		updateSale: async (folio: string, value: CreateSaleInput) => {
			saved.push({ folio, input: value });
			return { ...sale, folio };
		},
	} as unknown as SaleRepository;

	return { repo, saved };
}

describe("editar una venta", () => {
	it("guarda los cambios cuando el total cubre lo abonado y acreditado", async () => {
		const { repo, saved } = repository();

		await new UpdateSaleUseCase(repo).execute(sale, input(150));

		expect(saved).toHaveLength(1);
		expect(saved[0].folio).toBe("VTA-0010");
		expect(saved[0].input.concepts[0].unitPrice).toBe(150);
	});

	it("acepta un total igual a lo ya aplicado", async () => {
		const { repo, saved } = repository();

		await new UpdateSaleUseCase(repo).execute(sale, input(150));
		await new UpdateSaleUseCase(repo).execute(sale, input(150));

		expect(saved).toHaveLength(2);
	});

	it("rechaza un total menor a lo abonado más las notas de crédito, sin llamar a la API", async () => {
		const { repo, saved } = repository();

		await expect(new UpdateSaleUseCase(repo).execute(sale, input(100))).rejects.toThrow(
			/no puede ser menor a lo ya abonado y acreditado/,
		);
		expect(saved).toHaveLength(0);
	});
});
