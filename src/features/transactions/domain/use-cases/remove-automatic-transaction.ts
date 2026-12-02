import type { TransactionRepository } from "../repositories/transaction-repository";

/** Solo el módulo que creó un movimiento automático puede retirarlo. */
export class RemoveAutomaticTransactionUseCase {
	constructor(private readonly repository: TransactionRepository) {}

	execute(id: string) {
		const current = this.repository.getTransactions().find((item) => item.id === id);
		if (!current) return;
		if (!current.automatic) {
			throw new Error("Los movimientos manuales se eliminan desde Ingresos y Egresos.");
		}
		this.repository.deleteTransaction(id);
	}
}
