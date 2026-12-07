import { describe, expect, it } from "vitest";
import type { Quotation } from "../models/quotation";
import type { SaveQuotationInput } from "../models/save-quotation-input";
import { createFakeQuotationRepository } from "./fake-quotation-repository";
import { SaveQuotationUseCase } from "./save-quotation";

const input: SaveQuotationInput = {
	clientName: "Hospital General",
	date: "2026-11-01",
	validityDays: 15,
	ivaRate: 0,
	status: "Enviada",
	lines: [{ description: "Jeringas", quantity: 1, unitPrice: 180 }],
};

describe("guardar cotización", () => {
	it("crea con la API, que es quien asigna id y folio", async () => {
		const { repository, calls } = createFakeQuotationRepository();

		const quotation = await new SaveQuotationUseCase(repository).execute(input);

		expect(quotation.folio).toBe("COT-01");
		expect(calls).toEqual(["create"]);
	});

	it("actualiza por id y conserva folio y venta al editar", async () => {
		const current: Quotation = { ...input, id: "x", folio: "COT-02", saleFolio: "VTA-0001" };
		const { repository, calls } = createFakeQuotationRepository([current]);

		const quotation = await new SaveQuotationUseCase(repository).execute({ ...input, status: "Aceptada" }, current);

		expect(calls).toEqual(["update"]);
		expect(quotation).toMatchObject({ id: "x", folio: "COT-02", saleFolio: "VTA-0001", status: "Aceptada" });
	});
});
