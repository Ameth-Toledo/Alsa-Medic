import { roundMoney } from "../../../../core/lib/round-money";
import { getSupplierBalance } from "../get-supplier-balance";
import { getTotalPayable } from "../get-total-payable";
import type { SuppliersOverview } from "../models/suppliers-overview";
import type { SupplierLedgerRepository } from "../repositories/supplier-ledger-repository";
import type { SupplierRepository } from "../repositories/supplier-repository";

export class GetSuppliersOverviewUseCase {
	constructor(
		private readonly repository: SupplierRepository,
		private readonly ledger: SupplierLedgerRepository,
	) {}

	/** Calcula cada saldo una vez; el resumen y las filas lo reutilizan. */
	execute(): SuppliersOverview {
		const suppliers = [...this.repository.getSuppliers()].sort((a, b) =>
			a.name.localeCompare(b.name, "es"),
		);
		const purchases = this.ledger.getPurchases();
		const payments = this.ledger.getPayments();
		const balances = Object.fromEntries(
			suppliers.map((supplier) => [
				supplier.id,
				getSupplierBalance(supplier.id, purchases, payments),
			]),
		);
		const list = Object.values(balances);

		return {
			suppliers,
			balances,
			summary: {
				count: suppliers.length,
				invested: roundMoney(list.reduce((sum, item) => sum + item.invested, 0)),
				payable: getTotalPayable(list.map((item) => item.balance)),
			},
		};
	}
}
