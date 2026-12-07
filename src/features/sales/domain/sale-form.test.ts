import { describe, expect, it } from "vitest";
import { buildCreateSaleInput } from "./build-create-sale-input";
import { findSaleProject } from "./find-sale-project";
import { getSaleFormTotal } from "./get-sale-form-total";
import type { SaleConceptForm } from "./models/sale-concept-form";
import type { SaleForm } from "./models/sale-form";
import { hasSaleFormErrors, validateSaleForm } from "./validate-sale-form";

const line = (patch: Partial<SaleConceptForm> = {}): SaleConceptForm => ({
	key: 1,
	catalogId: "manual",
	description: "Guantes",
	type: "Producto",
	quantity: "2",
	unitPrice: "50.5",
	...patch,
});

const form = (patch: Partial<SaleForm> = {}): SaleForm => ({
	client: "cli-1",
	project: "pro-1",
	date: "2026-12-01",
	notes: "  ",
	lines: [line()],
	...patch,
});

describe("formulario de venta", () => {
	it("valida cliente, fecha y renglones", () => {
		expect(hasSaleFormErrors(validateSaleForm(form()))).toBe(false);

		const errors = validateSaleForm(
			form({ client: "", date: "", lines: [line({ description: " ", quantity: "0", unitPrice: "-1" })] }),
		);
		expect(errors).toMatchObject({
			client: "Selecciona un cliente",
			date: "Selecciona una fecha",
			lines: { 1: { description: "Escribe una descripción", quantity: "Mayor a 0", unitPrice: "Mayor o igual a 0" } },
		});
		expect(validateSaleForm(form({ lines: [] })).concepts).toBe("Agrega al menos un concepto");
	});

	it("suma los renglones y trata el texto vacío como cero", () => {
		expect(getSaleFormTotal([line(), line({ key: 2, quantity: "", unitPrice: "10" })])).toBe(101);
	});

	it("busca el proyecto por id o por nombre normalizado", () => {
		const projects = [{ id: "pro-1", name: "Clínica Norte" }];
		expect(findSaleProject(projects, "pro-1")?.id).toBe("pro-1");
		expect(findSaleProject(projects, " clinica  NORTE ")?.id).toBe("pro-1");
		expect(findSaleProject(projects, undefined)).toBeUndefined();
	});

	it("arma la venta con ids, nombres y números", () => {
		expect(
			buildCreateSaleInput(
				form(),
				[{ id: "cli-1", name: "Hospital General" }],
				[{ id: "pro-1", name: "Clínica Norte" }],
			),
		).toEqual({
			client: "Hospital General",
			clientId: "cli-1",
			project: "Clínica Norte",
			projectId: "pro-1",
			date: "2026-12-01",
			notes: undefined,
			concepts: [{ description: "Guantes", type: "Producto", quantity: 2, unitPrice: 50.5 }],
		});
	});

	it("manda el producto del inventario solo en los renglones elegidos del catálogo", () => {
		const input = buildCreateSaleInput(
			form({ lines: [line({ key: 1, catalogId: "prod-uuid" }), line({ key: 2, catalogId: "manual" })] }),
			[{ id: "cli-1", name: "Hospital General" }],
			[],
		);

		expect(input.concepts.map((concept) => concept.productId)).toEqual(["prod-uuid", undefined]);
	});
});
