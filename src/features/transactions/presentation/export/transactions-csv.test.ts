import { describe, expect, it } from "vitest";
import type { Project } from "../../../projects/domain/models/project";
import type { Transaction } from "../../domain/models/transaction";
import { buildTransactionsCsv } from "./transactions-csv";

const project: Project = {
	id: "pro-1",
	number: 1,
	name: "Proyecto Alpha",
	kind: "Productos",
	status: "Activo",
	incomeGoal: 0,
	createdAt: "2026-11-28",
};

const movement: Transaction = {
	id: "mov-7",
	number: 7,
	date: "2026-08-30",
	type: "Egreso",
	amount: 1850,
	category: "Logística",
	concept: '=SUMA("a")',
	automatic: false,
	projectId: "pro-1",
};

describe("exportación CSV", () => {
	it("genera BOM, columnas y texto protegido", () => {
		const csv = buildTransactionsCsv([movement], [project]);

		expect(csv.startsWith("\uFEFFfecha,folio,tipo,concepto,categoría,proyecto,monto")).toBe(true);
		expect(csv).toContain(`2026-08-30,MOV-0007,Egreso,"'=SUMA(""a"")","Logística","Proyecto Alpha",-1850.00`);
	});
});
