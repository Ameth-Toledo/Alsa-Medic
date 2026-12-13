import { describe, expect, it } from "vitest";
import type { Sale } from "../models/sale";
import type { UpdateSalePaymentInput } from "../models/update-sale-payment-input";
import type { SaleRepository } from "../repositories/sale-repository";
import { UpdateSalePaymentUseCase } from "./update-sale-payment";

const sale = { folio: "VTA-0010" } as Sale;
const input: UpdateSalePaymentInput = {
	folio: "VTA-0010",
	paymentId: "p1",
	amount: 100.004,
	date: "2026-12-05",
	method: "Efectivo",
	reference: "  R-1 ",
	note: "  ",
};

function repository() {
	const received: UpdateSalePaymentInput[] = [];
	const repo = {
		updatePayment: async (value: UpdateSalePaymentInput) => {
			received.push(value);
			return sale;
		},
	} as unknown as SaleRepository;

	return { repo, received };
}

describe("editar un abono de venta", () => {
	it("redondea el monto y limpia la referencia y la nota", async () => {
		const { repo, received } = repository();

		await new UpdateSalePaymentUseCase(repo).execute(input);

		expect(received[0]).toMatchObject({ paymentId: "p1", amount: 100, reference: "R-1", note: undefined });
	});

	it("rechaza montos en 0 o negativos y fechas vacías sin llamar a la API", async () => {
		const { repo, received } = repository();
		const useCase = new UpdateSalePaymentUseCase(repo);

		await expect(useCase.execute({ ...input, amount: 0 })).rejects.toThrow(/mayor a 0/);
		await expect(useCase.execute({ ...input, amount: -5 })).rejects.toThrow(/mayor a 0/);
		await expect(useCase.execute({ ...input, date: "" })).rejects.toThrow(/fecha/);
		expect(received).toHaveLength(0);
	});
});
