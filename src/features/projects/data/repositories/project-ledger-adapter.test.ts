import { describe, expect, it } from "vitest";
import { ProjectLedgerAdapter } from "./project-ledger-adapter";

const record = (id: string, patch: { projectId?: string; projectName?: string }) => ({
	id,
	number: 1,
	date: "2026-11-01",
	type: "Egreso" as const,
	amount: 10,
	concept: "",
	category: "Otros",
	automatic: false,
	...patch,
});

describe("adaptador del libro de proyectos", () => {
	it("desliga por id o por nombre y deja los demás", () => {
		const stored = [
			record("a", { projectId: "pro-1" }),
			record("b", { projectName: "Clínica Norte" }),
			record("c", { projectId: "pro-2" }),
		];
		const saved: typeof stored = [];

		new ProjectLedgerAdapter({
			getTransactions: () => stored,
			saveTransaction: (item) => saved.push(item),
		}).unlinkProject("pro-1", "Clínica Norte");

		expect(saved.map((item) => item.id)).toEqual(["a", "b"]);
		expect(saved.every((item) => !item.projectId && !item.projectName)).toBe(true);
	});

	it("entrega los movimientos con lo que Proyectos necesita", () => {
		const [first] = new ProjectLedgerAdapter({
			getTransactions: () => [record("a", { projectId: "pro-1" })],
			saveTransaction: () => {},
		}).getMovements();

		expect(first).toMatchObject({ id: "a", amount: 10, projectId: "pro-1" });
	});
});
