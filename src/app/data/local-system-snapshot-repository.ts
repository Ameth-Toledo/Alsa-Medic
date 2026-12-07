import { getProjectHref, getSupplierHref } from "../../core/lib/routes";
import type { SystemSnapshotRepository } from "../../features/assistant/domain/repositories/system-snapshot-repository";
import { getBankOverviewUseCase } from "../../features/bank/di/bank-use-cases";
import {
	getProjectDetailUseCase,
	getProjectsOverviewUseCase,
} from "../../features/projects/di/project-use-cases";
import { formatProjectCode } from "../../features/projects/domain/format-project-code";
import {
	getSaleBalanceUseCase,
	getSalesUseCase,
} from "../../features/sales/di/sale-use-cases";
import { getSaleStatus } from "../../features/sales/domain/sale-status-rules";
import { getSuppliersOverviewUseCase } from "../../features/suppliers/di/supplier-use-cases";
import { getTransactionsUseCase } from "../../features/transactions/di/transaction-use-cases";

/** Traduce los datos de cada módulo (todos vienen de la API) a lo que el asistente sabe leer. */
export const localSystemSnapshotRepository: SystemSnapshotRepository = {
	getSnapshot: async () => {
		const [bank, suppliers, sales, projectsOverview, transactions] = await Promise.all([
			getBankOverviewUseCase.execute(new Date()),
			getSuppliersOverviewUseCase.execute(),
			getSalesUseCase.execute(),
			getProjectsOverviewUseCase.execute(),
			getTransactionsUseCase.execute(),
		]);
		const details = await Promise.all(
			projectsOverview.projects.map((project) => getProjectDetailUseCase.execute(project.id)),
		);

		return {
			sales: sales.map((sale) => ({
				folio: sale.folio,
				client: sale.client,
				total: sale.total,
				paid: sale.paid,
				balance: getSaleBalanceUseCase.execute(sale),
				status: getSaleStatus(sale),
			})),
			projects: projectsOverview.projects.flatMap((project, index) => {
				const detail = details[index];
				if (!detail) return [];

				return {
					name: project.name,
					code: formatProjectCode(project.number),
					status: project.status,
					href: getProjectHref(project.id),
					billed: detail.figures.billed,
					collected: detail.figures.collected,
					due: detail.figures.due,
					expenses: detail.figures.expenses,
					profit: detail.figures.profit,
				};
			}),
			suppliers: suppliers.suppliers.map((supplier) => ({
				name: supplier.name,
				href: getSupplierHref(supplier.id),
				...suppliers.balances[supplier.id],
			})),
			movements: transactions.map(({ date, type, amount }) => ({ date, type, amount })),
			creditIncome: bank.creditIncome,
			creditPayments: bank.creditPayments,
			inventoryCost: bank.inventoryCost,
		};
	},
};
