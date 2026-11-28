import { describe, expect, it } from "vitest";
import { seedProjects } from "../../projects/data/constants/seed-projects";
import { seedTransactions } from "../data/constants/seed-transactions";
import {
	buildTransactionsCsv,
	emptyTransactionFilters,
	filterTransactions,
	getFilterCategories,
} from "./transaction-filters";
import { DeleteTransactionUseCase } from "./use-cases/delete-transaction";

describe("filtros y exportación de movimientos", () => {
	it("combina tipo, periodo y proyecto", () => {
		const result = filterTransactions(
			seedTransactions,
			{ type: "Egreso", period: "month", category: "", projectId: "pro-2" },
			"2026-11-28",
		);
		expect(result.map((item) => item.id)).toEqual(["mov-13"]);
		expect(filterTransactions(seedTransactions, emptyTransactionFilters, "2026-11-28")).toHaveLength(15);
	});

	it("acota las categorías al tipo", () => {
		const categories = getFilterCategories(seedTransactions, "Egreso");
		expect(categories).toContain("Pago de crédito");
		expect(categories).not.toContain("Anticipo");
		expect(getFilterCategories(seedTransactions, "Todos")).toContain("Crédito recibido");
	});

	it("genera CSV con BOM, columnas y texto protegido", () => {
		const csv = buildTransactionsCsv(
			[{ ...seedTransactions[6], concept: '=SUMA("a")' }],
			seedProjects,
		);
		expect(csv.startsWith("\uFEFFfecha,folio,tipo,concepto,categoría,proyecto,monto")).toBe(true);
		expect(csv).toContain(`2026-08-30,MOV-0007,Egreso,"'=SUMA(""a"")","Logística","Proyecto Alpha",-1850.00`);
	});

	it("no elimina movimientos automáticos", () => {
		const useCase = new DeleteTransactionUseCase({
			getTransactions: () => [],
			saveTransaction: () => {},
			deleteTransaction: () => {},
		});
		expect(() => useCase.execute(seedTransactions[0])).toThrow();
	});
});
