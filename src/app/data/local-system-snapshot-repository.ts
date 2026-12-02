import { getProjectHref, getSupplierHref } from "../../core/lib/routes";
import type { SystemSnapshotRepository } from "../../features/assistant/domain/repositories/system-snapshot-repository";
import {
	getBankOverviewUseCase,
	getInventoryCostUseCase,
} from "../../features/bank/di/bank-use-cases";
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

/** Traduce los datos de cada módulo a lo que el asistente sabe leer. */
export const localSystemSnapshotRepository: SystemSnapshotRepository = {
	getSnapshot: () => {
		const bank = getBankOverviewUseCase.execute(new Date());
		const suppliers = getSuppliersOverviewUseCase.execute();

		return {
			sales: getSalesUseCase.execute().map((sale) => ({
				folio: sale.folio,
				client: sale.client,
				total: sale.total,
				paid: sale.paid,
				balance: getSaleBalanceUseCase.execute(sale),
				status: getSaleStatus(sale),
			})),
			projects: getProjectsOverviewUseCase.execute().projects.flatMap((project) => {
				const detail = getProjectDetailUseCase.execute(project.id);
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
			movements: getTransactionsUseCase
				.execute()
				.map(({ date, type, amount }) => ({ date, type, amount })),
			creditIncome: bank.creditIncome,
			creditPayments: bank.creditPayments,
			inventoryCost: getInventoryCostUseCase.execute(),
		};
	},
};
