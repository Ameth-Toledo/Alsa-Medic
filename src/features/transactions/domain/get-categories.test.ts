import { describe, expect, it } from "vitest";
import { getCategories } from "./get-categories";

describe("categorías por tipo", () => {
	it("separa las de ingreso y las de egreso", () => {
		expect(getCategories("Ingreso")).toContain("Anticipo");
		expect(getCategories("Egreso")).not.toContain("Anticipo");
	});
});
