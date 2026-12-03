import { describe, expect, it } from "vitest";
import type { Quotation } from "../models/quotation";
import type { SaveQuotationInput } from "../models/save-quotation-input";
import type { QuotationRepository } from "../repositories/quotation-repository";
import { SaveQuotationUseCase } from "./save-quotation";

const input: SaveQuotationInput = {
	clientName: "Hospital General",
	date: "2026-11-01",
	validityDays: 15,
	ivaRate: 0,
	status: "Enviada",
	lines: [{ description: "Jeringas", quantity: 1, unitPrice: 180 }],
};

function repository(initial: Quotation[]) {
	const saved: Quotation[] = [];
	const repo: QuotationRepository = {
		getQuotations: () => initial,
		saveQuotation: (quotation) => saved.push(quotation),
		deleteQuotation: () => {},
	};
	return { repo, saved };
}

describe("guardar cotización", () => {
	it("asigna el siguiente folio al crear", () => {
		const { repo, saved } = repository([{ ...input, id: "x", folio: "COT-07" }]);
		const quotation = new SaveQuotationUseCase(repo).execute(input);

		expect(quotation.folio).toBe("COT-08");
		expect(saved).toEqual([quotation]);
	});

	it("conserva id, folio y venta al editar", () => {
		const current: Quotation = { ...input, id: "x", folio: "COT-02", saleFolio: "VTA-0001" };
		const { repo } = repository([current]);
		const quotation = new SaveQuotationUseCase(repo).execute(
			{ ...input, status: "Aceptada" },
			current,
		);

		expect(quotation).toMatchObject({ id: "x", folio: "COT-02", saleFolio: "VTA-0001", status: "Aceptada" });
	});
});
