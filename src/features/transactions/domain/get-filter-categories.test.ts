import { describe, expect, it } from "vitest";
import { getFilterCategories } from "./get-filter-categories";

describe("categorías del filtro", () => {
	it("acota las categorías al tipo y suma las de los datos", () => {
		const categories = getFilterCategories(
			[
				{
					id: "x",
					number: 1,
					date: "2026-11-01",
					type: "Egreso",
					amount: 1,
					category: "Categoría vieja",
					concept: "",
					automatic: false,
				},
			],
			"Egreso",
		);
		expect(categories).toContain("Pago de crédito");
		expect(categories).toContain("Categoría vieja");
		expect(categories).not.toContain("Crédito recibido");
		expect(getFilterCategories([], "Todos")).toContain("Crédito recibido");
	});
});
