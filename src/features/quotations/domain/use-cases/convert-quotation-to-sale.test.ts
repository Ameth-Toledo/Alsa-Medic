import { describe, expect, it } from "vitest";
import type { Quotation } from "../models/quotation";
import type { QuotationSalesPort } from "../repositories/quotation-sales-port";
import { ConvertQuotationToSaleUseCase, QuotationConversionError } from "./convert-quotation-to-sale";
import { createFakeQuotationRepository } from "./fake-quotation-repository";

const accepted: Quotation = {
	id: "cot-1",
	folio: "COT-01",
	date: "2026-10-09",
	clientId: "cli-1",
	clientName: "Clínica San Rafael",
	validityDays: 15,
	ivaRate: 16,
	status: "Aceptada",
	lines: [
		{ description: "Jeringas", quantity: 2, unitPrice: 100, productId: "pro-1" },
		{ description: "Instalación", quantity: 1, unitPrice: 300 },
	],
};

/** La "API" falsa convierte la cotización y le deja el folio de la venta, como el servidor. */
function setup(quotation: Quotation = accepted) {
	const memory = createFakeQuotationRepository([quotation]);
	const conversions: { quotationId: string; date: string }[] = [];
	const sales: QuotationSalesPort = {
		convertQuotation: async (quotationId, date) => {
			conversions.push({ quotationId, date });
			await memory.repository.updateQuotation(quotationId, {
				...quotation,
				status: "Convertida en venta",
			});
			return { folio: "VTA-0007" };
		},
	};
	const useCase = new ConvertQuotationToSaleUseCase(memory.repository, sales, () => "2026-11-20");

	return { useCase, conversions, memory };
}

describe("convertir cotización en venta", () => {
	it("pide a la API la conversión con la fecha de hoy y devuelve la cotización ya convertida", async () => {
		const { useCase, conversions } = setup();

		const converted = await useCase.execute(accepted);

		expect(conversions).toEqual([{ quotationId: "cot-1", date: "2026-11-20" }]);
		expect(converted.status).toBe("Convertida en venta");
	});

	it("rechaza sin llamar a la API lo que no es una cotización aceptada", async () => {
		const { useCase, conversions } = setup();

		await expect(useCase.execute({ ...accepted, status: "Enviada" })).rejects.toBeInstanceOf(QuotationConversionError);
		await expect(useCase.execute({ ...accepted, status: "Convertida en venta" })).rejects.toThrow("ya se convirtió");
		expect(conversions).toHaveLength(0);
	});

	it("exige un cliente registrado", async () => {
		const { useCase, conversions } = setup();

		await expect(useCase.execute({ ...accepted, clientId: undefined })).rejects.toThrow("Registra al cliente");
		expect(conversions).toHaveLength(0);
	});
});
