import { describe, expect, it } from "vitest";
import { seedSales } from "../../sales/data/constants/seed-sales";
import type { Sale } from "../../sales/domain/models/sale";
import type { Transaction } from "../../transactions/domain/models/transaction";
import { seedTransactions } from "../../transactions/data/constants/seed-transactions";
import { seedProjects } from "../data/constants/seed-projects";
import { getProjectOverview } from "./project-rules";
import { DeleteProjectUseCase } from "./use-cases/delete-project";

describe("detalle de proyecto", () => {
	it("calcula utilidad como cobrado menos egresos", () => {
		const overview = getProjectOverview(seedProjects[0], seedSales, seedTransactions);
		expect(overview).toMatchObject({
			billed: 2400,
			collected: 2400,
			due: 0,
			expenses: 1850,
			profit: 550,
			goalProgress: 20,
		});
	});

	it("al eliminar conserva ventas y movimientos sin proyecto", () => {
		const sales: Sale[] = [];
		const transactions: Transaction[] = [];
		const deleted: string[] = [];
		new DeleteProjectUseCase(
			{ getProjects: () => seedProjects, saveProject: () => {}, deleteProject: (id) => deleted.push(id) },
			{ getSales: () => seedSales, saveSale: (sale) => sales.push(sale), getNextFolio: () => "", getSaleByFolio: () => undefined, deleteSale: () => {} },
			{ getTransactions: () => seedTransactions, saveTransaction: (item) => transactions.push(item), deleteTransaction: () => {} },
		).execute(seedProjects[0]);

		expect(deleted).toEqual(["pro-1"]);
		expect(sales).toHaveLength(1);
		expect(sales[0].project).toBeUndefined();
		expect(transactions.every((item) => item.projectId === undefined)).toBe(true);
		expect(transactions).toHaveLength(2);
	});

	it("suma los ingresos manuales a lo cobrado y no repite los automáticos", () => {
		const movement = { number: 1, date: "2026-11-28", type: "Ingreso" as const, projectId: "pro-1" };
		const overview = getProjectOverview(seedProjects[0], seedSales, [
			{ ...movement, amount: 500, automatic: false },
			{ ...movement, amount: 2400, automatic: true },
		]);

		expect(overview.collected).toBe(2900);
	});
});
