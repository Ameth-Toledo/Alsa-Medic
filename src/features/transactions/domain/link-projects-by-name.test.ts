import { describe, expect, it } from "vitest";
import { linkProjectsByName } from "./link-projects-by-name";
import type { Transaction } from "./models/transaction";

const income: Transaction = {
	id: "venta-1",
	number: 1,
	date: "2026-11-28",
	type: "Ingreso",
	amount: 100,
	category: "Cobro de venta",
	concept: "Abono",
	automatic: true,
	projectName: "  campaña   NORTE ",
};

describe("proyecto de los abonos", () => {
	it("lo relaciona por nombre normalizado", () => {
		const [linked] = linkProjectsByName([income], [{ id: "pro-1", name: "Campana Norte" }]);
		expect(linked.projectId).toBe("pro-1");
	});

	it("lo deja sin proyecto si el nombre no existe", () => {
		expect(linkProjectsByName([income], [])[0].projectId).toBeUndefined();
	});
});
