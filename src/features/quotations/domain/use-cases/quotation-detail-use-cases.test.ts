import { describe, expect, it } from "vitest";
import type { Quotation } from "../models/quotation";
import type { QuotationClientSalesPort } from "../repositories/quotation-client-sales-port";
import type { QuotationRepository } from "../repositories/quotation-repository";
import { ChangeQuotationStatusUseCase } from "./change-quotation-status";
import { DeleteQuotationUseCase } from "./delete-quotation";
import { GetQuotationByIdUseCase } from "./get-quotation-by-id";
import { GetQuotationClientStatementUseCase } from "./get-quotation-client-statement";

const quotation: Quotation = {
	id: "cot-1",
	folio: "COT-01",
	date: "2026-10-09",
	clientName: "Clínica San Rafael",
	validityDays: 15,
	ivaRate: 0,
	status: "Enviada",
	lines: [{ description: "Jeringas", quantity: 2, unitPrice: 100 }],
};

function memoryRepository(initial: Quotation[]) {
	let items = [...initial];
	const repository: QuotationRepository = {
		getQuotations: () => items,
		saveQuotation: (saved) => {
			items = items.map((item) => (item.id === saved.id ? saved : item));
		},
		deleteQuotation: (id) => {
			items = items.filter((item) => item.id !== id);
		},
	};
	return { repository, items: () => items };
}

describe("detalle de cotización", () => {
	it("busca por id y devuelve undefined si no existe", () => {
		const { repository } = memoryRepository([quotation]);
		const useCase = new GetQuotationByIdUseCase(repository);

		expect(useCase.execute("cot-1")?.folio).toBe("COT-01");
		expect(useCase.execute("nada")).toBeUndefined();
	});

	it("cambia el estado y lo guarda", () => {
		const memory = memoryRepository([quotation]);
		new ChangeQuotationStatusUseCase(memory.repository).execute(quotation, "Aceptada");

		expect(memory.items()[0].status).toBe("Aceptada");
	});

	it("elimina la cotización", () => {
		const memory = memoryRepository([quotation]);
		new DeleteQuotationUseCase(memory.repository).execute("cot-1");

		expect(memory.items()).toEqual([]);
	});

	it("arma el estado de cuenta con ventas, saldo y cotizaciones del cliente", () => {
		const { repository } = memoryRepository([
			quotation,
			{ ...quotation, id: "cot-2", folio: "COT-02", clientName: "Otro cliente" },
		]);
		const sales: QuotationClientSalesPort = {
			getSalesByClient: () => [
				{ folio: "VTA-0002", date: "2026-10-20", total: 500, paid: 100, balance: 400 },
				{ folio: "VTA-0001", date: "2026-10-01", total: 300, paid: 300, balance: 0 },
			],
		};

		const statement = new GetQuotationClientStatementUseCase(repository, sales).execute(
			"Clínica San Rafael",
		);

		expect(statement.sales.map((sale) => sale.folio)).toEqual(["VTA-0001", "VTA-0002"]);
		expect(statement.quotations.map((item) => item.folio)).toEqual(["COT-01"]);
		expect(statement).toMatchObject({ billed: 800, paid: 400, balance: 400 });
	});
});
