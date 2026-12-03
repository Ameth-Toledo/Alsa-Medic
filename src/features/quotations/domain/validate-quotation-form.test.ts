import { describe, expect, it } from "vitest";
import { buildSaveQuotationInput } from "./build-save-quotation-input";
import type { QuotationForm } from "./models/quotation-form";
import { hasQuotationFormErrors, validateQuotationForm } from "./validate-quotation-form";

const form: QuotationForm = {
	clientId: "",
	clientName: "  Prospecto  ",
	date: "2026-10-09",
	validityDays: "15",
	ivaRate: "16",
	status: "Borrador",
	notes: "  ",
	lines: [{ key: 1, productId: "manual", description: " Guantes ", quantity: "2", unitPrice: "100" }],
};

describe("formulario de cotización", () => {
	it("acepta un formulario válido y lo convierte en datos limpios", () => {
		expect(hasQuotationFormErrors(validateQuotationForm(form))).toBe(false);
		expect(buildSaveQuotationInput(form)).toEqual({
			clientId: undefined,
			clientName: "Prospecto",
			date: "2026-10-09",
			validityDays: 15,
			ivaRate: 16,
			status: "Borrador",
			notes: undefined,
			lines: [{ description: "Guantes", quantity: 2, unitPrice: 100, productId: undefined }],
		});
	});

	it("marca los campos obligatorios y los renglones inválidos", () => {
		const errors = validateQuotationForm({
			...form,
			clientName: " ",
			date: "",
			validityDays: "0",
			ivaRate: "-1",
			lines: [{ key: 7, productId: "manual", description: "", quantity: "0", unitPrice: "-5" }],
		});

		expect(errors).toMatchObject({
			clientName: "Escribe el nombre del cliente",
			date: "Selecciona una fecha",
			validityDays: "Entero mayor a 0",
			ivaRate: "Mayor o igual a 0",
		});
		expect(Object.keys(errors.lineErrors[7])).toEqual(["description", "quantity", "unitPrice"]);
	});

	it("pide al menos un producto", () => {
		expect(validateQuotationForm({ ...form, lines: [] }).lines).toBe("Agrega al menos un producto");
	});
});
