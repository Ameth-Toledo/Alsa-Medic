import { roundMoney } from "../../../../core/lib/round-money";
import { parseAmount } from "../../../../core/lib/text";
import type { Transaction } from "../models/transaction";
import { creditIncomeCategory } from "../models/transaction-categories";
import type { TransactionForm } from "../models/transaction-form";
import type { CreditRequestRepository } from "../repositories/credit-request-repository";
import type { TransactionRepository } from "../repositories/transaction-repository";
import { isCreditIncome } from "../transaction-rules";

export class SaveTransactionUseCase {
	constructor(
		private readonly repository: TransactionRepository,
		private readonly credits: CreditRequestRepository,
	) {}

	/** Recibe un formulario ya validado; crea o edita un movimiento manual. */
	execute(form: TransactionForm, current?: Transaction): Transaction {
		if (current?.automatic) {
			throw new Error("Los movimientos automáticos no se editan.");
		}

		const nextNumber =
			Math.max(
				0,
				// Los folios externos (abonos) llevan su propio consecutivo.
				...this.repository
					.getTransactions()
					.filter((item) => !item.code)
					.map((item) => item.number),
			) + 1;
		const number = current?.number ?? nextNumber;
		// Al editar no se puede convertir un movimiento en crédito.
		const isCredit = !current && isCreditIncome(form);
		const category = isCredit ? creditIncomeCategory : form.category;

		const transaction: Transaction = {
			id: current?.id ?? `mov-${number}`,
			number,
			date: form.date,
			type: form.type,
			amount: roundMoney(parseAmount(form.amount)),
			category,
			concept:
				form.concept.trim() ||
				(isCredit ? `Crédito de ${form.lender.trim()}` : category),
			automatic: isCredit,
			projectId: form.projectId || undefined,
		};

		this.repository.saveTransaction(transaction);

		if (isCredit) {
			this.credits.saveCreditRequest({
				id: `cre-${transaction.id}`,
				transactionId: transaction.id,
				lender: form.lender.trim(),
				amount: transaction.amount,
				date: transaction.date,
				calculation: form.calculation,
				annualRate: parseAmount(form.annualRate),
				termMonths: parseAmount(form.termMonths),
			});
		}

		return transaction;
	}
}
