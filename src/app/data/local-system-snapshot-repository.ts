import { getProjectHref, getSupplierHref } from "../../core/lib/routes";
import type { SystemSnapshotRepository } from "../../features/assistant/domain/repositories/system-snapshot-repository";
import { inventoryValueRepository } from "../../features/bank/di/inventory-value-repository";
import { projectRepository } from "../../features/projects/di/project-repository";
import {
	formatProjectCode,
	getProjectOverview,
} from "../../features/projects/domain/project-rules";
import { saleRepository } from "../../features/sales/di/sale-repository";
import {
	getSaleBalance,
	getSaleStatus,
} from "../../features/sales/domain/sale-status-rules";
import {
	supplierLedgerRepository,
	supplierRepository,
} from "../../features/suppliers/di/supplier-repository";
import { getSupplierBalance } from "../../features/suppliers/domain/supplier-rules";
import { transactionRepository } from "../../features/transactions/di/transaction-repository";
import { linkProjectsByName } from "../../features/transactions/domain/link-projects-by-name";
import { creditPaymentCategory } from "../../features/transactions/domain/models/transaction-categories";
import {
	getCreditIncome,
	sumByCategory,
} from "../../features/transactions/domain/transaction-rules";

/** Traduce los datos de cada módulo a lo que el asistente sabe leer. */
export const localSystemSnapshotRepository: SystemSnapshotRepository = {
	getSnapshot: () => {
		const sales = saleRepository.getSales();
		const projects = projectRepository.getProjects();
		const purchases = supplierLedgerRepository.getPurchases();
		const payments = supplierLedgerRepository.getPayments();
		const transactions = linkProjectsByName(
			transactionRepository.getTransactions(),
			projects,
		);

		return {
			sales: sales.map((sale) => ({
				folio: sale.folio,
				client: sale.client,
				total: sale.total,
				paid: sale.paid,
				balance: getSaleBalance(sale),
				status: getSaleStatus(sale),
			})),
			projects: projects.map((project) => {
				const overview = getProjectOverview(project, sales, transactions);

				return {
					name: project.name,
					code: formatProjectCode(project.number),
					status: project.status,
					href: getProjectHref(project.id),
					billed: overview.billed,
					collected: overview.collected,
					due: overview.due,
					expenses: overview.expenses,
					profit: overview.profit,
				};
			}),
			suppliers: supplierRepository.getSuppliers().map((supplier) => ({
				name: supplier.name,
				href: getSupplierHref(supplier.id),
				...getSupplierBalance(supplier.id, purchases, payments),
			})),
			movements: transactions.map(({ date, type, amount }) => ({ date, type, amount })),
			creditIncome: getCreditIncome(transactions),
			creditPayments: sumByCategory(transactions, creditPaymentCategory),
			inventoryCost: inventoryValueRepository.getInventoryCost(),
		};
	},
};
