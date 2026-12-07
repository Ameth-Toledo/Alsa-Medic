import { describe, expect, it } from "vitest";
import { getFilterCategories } from "./get-filter-categories";
import type { TransactionCategory } from "./models/transaction-category";

const categories: TransactionCategory[] = [
	{ type: "Ingreso", name: "Anticipo", system: false },
	{ type: "Ingreso", name: "Crédito recibido", system: true },
	{ type: "Egreso", name: "Pago de crédito", system: true },
];

describe("categorías del filtro", () => {
	it("acota las categorías al tipo y suma las de los datos, incluidas las del sistema", () => {
		const result = getFilterCategories(
			categories,
			[{ id: "x", number: 1, date: "2026-11-01", type: "Egreso", amount: 1, category: "Categoría vieja", concept: "", automatic: false }],
			"Egreso",
		);

		expect(result).toContain("Pago de crédito");
		expect(result).toContain("Categoría vieja");
		expect(result).not.toContain("Crédito recibido");
		expect(getFilterCategories(categories, [], "Todos")).toContain("Crédito recibido");
	});

	it("no repite categorías que están en la API y en los datos", () => {
		const result = getFilterCategories(
			categories,
			[{ id: "x", number: 1, date: "2026-11-01", type: "Ingreso", amount: 1, category: "Anticipo", concept: "", automatic: false }],
			"Ingreso",
		);

		expect(result.filter((name) => name === "Anticipo")).toHaveLength(1);
	});
});
