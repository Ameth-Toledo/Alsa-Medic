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

	/** La API no da saldos en el listado: se lee el libro de cada proveedor y cada saldo se calcula una vez. */
	async execute(): Promise<SuppliersOverview> {
		const suppliers = await this.repository.getSuppliers();
		const ledgers = await Promise.all(suppliers.map((supplier) => this.ledger.getLedger(supplier.id)));
		const balances = Object.fromEntries(
			suppliers.map((supplier, index) => [
				supplier.id,
				getSupplierBalance(supplier.id, ledgers[index].purchases, ledgers[index].payments),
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
