import { describe, expect, it } from "vitest";
import { buildSaleForm } from "./build-sale-form";
import type { Sale } from "./models/sale";

const sale: Sale = {
	folio: "VTA-0010",
	date: "2026-12-01",
	client: "Clínica",
	clientId: "c1",
	projectId: "pr1",
	notes: "Entrega parcial",
	concepts: [
		{ description: "Guantes", type: "Producto", quantity: 2.5, unitPrice: 100.5, productId: "p1" },
		{ description: "Instalación", type: "Servicio", quantity: 1, unitPrice: 500 },
	],
	total: 751.25,
	paid: 0,
};

describe("formulario para editar una venta", () => {
	it("carga cliente, proyecto, fecha, notas y conceptos", () => {
		let key = 10;
		const form = buildSaleForm(sale, () => key++);

		expect(form).toMatchObject({ client: "c1", project: "pr1", date: "2026-12-01", notes: "Entrega parcial" });
		expect(form.lines).toEqual([
			{ key: 10, catalogId: "p1", description: "Guantes", type: "Producto", quantity: "2.5", unitPrice: "100.5" },
			{ key: 11, catalogId: "manual", description: "Instalación", type: "Servicio", quantity: "1", unitPrice: "500" },
		]);
	});

	it("deja vacíos el proyecto y las notas si la venta no los tiene", () => {
		const form = buildSaleForm({ ...sale, projectId: undefined, notes: undefined, clientId: undefined }, () => 1);

		expect(form).toMatchObject({ client: "", project: "", notes: "" });
	});
});
