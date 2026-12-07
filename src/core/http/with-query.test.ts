import { describe, expect, it } from "vitest";
import { withQuery } from "./with-query";

describe("withQuery", () => {
	it("agrega solo los parámetros con valor y los codifica", () => {
		expect(withQuery("/transactions", { type: "Egreso", category: "Pago a proveedor", project_id: "" })).toBe(
			"/transactions?type=Egreso&category=Pago+a+proveedor",
		);
	});

	it("no agrega signo de pregunta si no hay parámetros", () => {
		expect(withQuery("/sales", { a: undefined, b: null, c: "" })).toBe("/sales");
	});

	it("conserva el cero y el falso", () => {
		expect(withQuery("/x", { page: 0, all: false })).toBe("/x?page=0&all=false");
	});
});
