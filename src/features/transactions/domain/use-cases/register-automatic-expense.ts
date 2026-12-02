import { roundMoney } from "../../../../core/lib/round-money";
import type { AutomaticExpense } from "../models/automatic-expense";
import type { Transaction } from "../models/transaction";
import type { TransactionRepository } from "../repositories/transaction-repository";
import { getNextTransactionNumber } from "../get-next-transaction-number";

/** Egreso que genera otro módulo: se registra bloqueado para edición manual. */
export class RegisterAutomaticExpenseUseCase {
	constructor(private readonly repository: TransactionRepository) {}

	execute(expense: AutomaticExpense): Transaction {
		const amount = roundMoney(expense.amount);
		if (!(amount > 0) || !expense.date) throw new Error("El egreso no es válido.");

		const number = getNextTransactionNumber(this.repository.getTransactions());
		const transaction: Transaction = {
			id: `mov-${number}`,
			number,
			date: expense.date,
			type: "Egreso",
			amount,
			category: expense.category,
			concept: expense.concept,
			automatic: true,
		};
		this.repository.saveTransaction(transaction);

		return transaction;
	}
}
