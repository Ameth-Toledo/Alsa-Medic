import { describe, expect, it } from "vitest";
import type { RegisterCreditNoteInput } from "./models/register-credit-note-input";
import type { RegisterSalePaymentInput } from "./models/register-sale-payment-input";
import type { Sale } from "./models/sale";
import type { SaleRepository } from "./repositories/sale-repository";
import { getClientBalance, getSaleBalance, getSaleCredit, getSaleStatus } from "./sale-status-rules";
import { DeleteSaleUseCase } from "./use-cases/delete-sale";
import { RegisterCreditNoteUseCase } from "./use-cases/register-credit-note";
import { RegisterSalePaymentUseCase } from "./use-cases/register-sale-payment";

const sale: Sale = {
	folio: "VTA-0010",
	quotationFolio: "COT-001-05",
	date: "2026-10-14",
	client: "Dr. Alex de la Cruz Guillen",
	project: "Proyecto Alpha",
	concepts: [{ description: "Insumos médicos", type: "Producto", quantity: 1, unitPrice: 1500 }],
	total: 1500,
	paid: 0,
	payments: [],
	creditNotes: [],
};

/** Repositorio falso: anota lo que recibe y responde la venta ya actualizada, como haría la API. */
function setup() {
	const received = {
		payments: [] as RegisterSalePaymentInput[],
		creditNotes: [] as RegisterCreditNoteInput[],
		deleted: [] as string[],
	};

	const unused = async () => {
		throw new Error("no se usa");
	};
	const repository: SaleRepository = {
		getSales: unused,
		getSaleByFolio: unused,
		createSale: unused,
		createSaleFromQuotation: unused,
		updateSale: unused,
		updatePayment: unused,
		registerPayment: async (input) => {
			received.payments.push(input);
			return {
				...sale,
				paid: input.amount,
				payments: [{ id: "VTA-0010-1", date: input.date, amount: input.amount, method: input.method }],
			};
		},
		registerCreditNote: async (input) => {
			received.creditNotes.push(input);
			return {
				...sale,
				creditNotes: [
					{ id: "VTA-0010-NC-1", date: input.date, amount: input.amount, reason: input.reason, note: input.note },
				],
			};
		},
		deleteSale: async (folio) => {
			received.deleted.push(folio);
		},
	};

	return { repository, received };
}

describe("registro de abonos de venta", () => {
	it("manda el abono ya limpio a la API y devuelve la venta actualizada", async () => {
		const { repository, received } = setup();

		const result = await new RegisterSalePaymentUseCase(repository).execute({
			folio: sale.folio,
			amount: 500.004,
			date: "2026-11-01",
			method: "Transferencia",
			reference: "  TRF-1001 ",
			note: "   ",
		});

		expect(received.payments).toEqual([
			{
				folio: "VTA-0010",
				amount: 500,
				date: "2026-11-01",
				method: "Transferencia",
				reference: "TRF-1001",
				note: undefined,
			},
		]);
		expect(result.sale.paid).toBe(500);
		expect(getSaleBalance(result.sale)).toBe(1000);
		expect(getSaleStatus(result.sale)).toBe("Parcial");
	});

	it("rechaza montos inválidos o sin fecha sin llamar a la API", async () => {
		const { repository, received } = setup();
		const useCase = new RegisterSalePaymentUseCase(repository);
		const base = { folio: sale.folio, date: "2026-11-01", method: "Efectivo" } as const;

		await expect(useCase.execute({ ...base, amount: 0 })).rejects.toThrow(/mayor a 0/);
		await expect(useCase.execute({ ...base, amount: Number.NaN })).rejects.toThrow(/mayor a 0/);
		await expect(useCase.execute({ ...base, amount: 10, date: "" })).rejects.toThrow(/fecha/);
		expect(received.payments).toHaveLength(0);
	});

	it("deja que la API rechace un abono mayor al saldo y propaga su mensaje", async () => {
		const { repository } = setup();
		repository.registerPayment = async () => {
			throw new Error("el abono no puede ser mayor al saldo pendiente");
		};

		await expect(
			new RegisterSalePaymentUseCase(repository).execute({
				folio: sale.folio,
				amount: 1500.01,
				date: "2026-11-01",
				method: "Efectivo",
			}),
		).rejects.toThrow(/mayor al saldo pendiente/);
	});

	it("elimina la venta por su folio", async () => {
		const { repository, received } = setup();

		await new DeleteSaleUseCase(repository).execute(sale.folio);

		expect(received.deleted).toEqual(["VTA-0010"]);
	});

	it("calcula el saldo total pendiente del cliente", () => {
		const other: Sale = { ...sale, folio: "VTA-0008", quotationFolio: undefined, paid: 600, total: 1800 };

		expect(getClientBalance([sale, other], sale.client)).toBe(2700);
	});
});

describe("notas de crédito de venta", () => {
	it("reduce el saldo sin cambiar lo cobrado", async () => {
		const { repository, received } = setup();

		const result = await new RegisterCreditNoteUseCase(repository).execute({
			folio: sale.folio,
			amount: 500,
			date: "2026-11-29",
			reason: "Descuento",
			note: " Ajuste comercial ",
		});

		expect(received.creditNotes[0]).toMatchObject({ amount: 500, note: "Ajuste comercial" });
		expect(result.creditNote).toMatchObject({ id: "VTA-0010-NC-1", amount: 500, reason: "Descuento" });
		expect(result.sale.paid).toBe(0);
		expect(getSaleCredit(result.sale)).toBe(500);
		expect(getSaleBalance(result.sale)).toBe(1000);
		expect(getSaleStatus(result.sale)).toBe("Parcial");
	});

	it("rechaza montos no positivos sin llamar a la API", async () => {
		const { repository, received } = setup();

		await expect(
			new RegisterCreditNoteUseCase(repository).execute({
				folio: sale.folio,
				amount: -5,
				date: "2026-11-29",
				reason: "Ajuste",
			}),
		).rejects.toThrow(/mayor a 0/);
		expect(received.creditNotes).toHaveLength(0);
	});
});
