import { describe, expect, it } from "vitest";
import { getCategories } from "./get-categories";
import type { TransactionCategory } from "./models/transaction-category";

const categories: TransactionCategory[] = [
	{ type: "Ingreso", name: "Anticipo", system: false },
	{ type: "Ingreso", name: "Crédito recibido", system: true },
	{ type: "Egreso", name: "Renta", system: false },
	{ type: "Egreso", name: "Pago de crédito", system: true },
];

describe("categorías por tipo", () => {
	it("separa las de ingreso y las de egreso", () => {
		expect(getCategories(categories, "Ingreso")).toContain("Anticipo");
		expect(getCategories(categories, "Egreso")).not.toContain("Anticipo");
	});

	it("no ofrece las que solo genera el sistema", () => {
		expect(getCategories(categories, "Ingreso")).not.toContain("Crédito recibido");
		expect(getCategories(categories, "Egreso")).not.toContain("Pago de crédito");
	});
});
