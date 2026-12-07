import { describe, expect, it } from "vitest";
import type { Quotation } from "../models/quotation";
import type { QuotationClientSalesPort } from "../repositories/quotation-client-sales-port";
import { ChangeQuotationStatusUseCase } from "./change-quotation-status";
import { DeleteQuotationUseCase } from "./delete-quotation";
import { createFakeQuotationRepository } from "./fake-quotation-repository";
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

describe("detalle de cotización", () => {
	it("busca por id y devuelve undefined si no existe", async () => {
		const { repository } = createFakeQuotationRepository([quotation]);
		const useCase = new GetQuotationByIdUseCase(repository);

		expect((await useCase.execute("cot-1"))?.folio).toBe("COT-01");
		expect(await useCase.execute("nada")).toBeUndefined();
	});

	it("cambia el estado y lo guarda", async () => {
		const memory = createFakeQuotationRepository([quotation]);

		const updated = await new ChangeQuotationStatusUseCase(memory.repository).execute(quotation, "Aceptada");

		expect(updated.status).toBe("Aceptada");
		expect(memory.items()[0].status).toBe("Aceptada");
	});

	it("elimina la cotización", async () => {
		const memory = createFakeQuotationRepository([quotation]);

		await new DeleteQuotationUseCase(memory.repository).execute("cot-1");

		expect(memory.items()).toEqual([]);
	});

	it("arma el estado de cuenta con ventas, saldo y cotizaciones del cliente", async () => {
		const { repository } = createFakeQuotationRepository([
			quotation,
			{ ...quotation, id: "cot-2", folio: "COT-02", clientName: "Otro cliente" },
		]);
		const sales: QuotationClientSalesPort = {
			getSalesByClient: async () => [
				{ folio: "VTA-0002", date: "2026-10-20", total: 500, paid: 100, balance: 400 },
				{ folio: "VTA-0001", date: "2026-10-01", total: 300, paid: 300, balance: 0 },
			],
		};

		const statement = await new GetQuotationClientStatementUseCase(repository, sales).execute("Clínica San Rafael");

		expect(statement.sales.map((sale) => sale.folio)).toEqual(["VTA-0001", "VTA-0002"]);
		expect(statement.quotations.map((item) => item.folio)).toEqual(["COT-01"]);
		expect(statement).toMatchObject({ billed: 800, paid: 400, balance: 400 });
	});
});
