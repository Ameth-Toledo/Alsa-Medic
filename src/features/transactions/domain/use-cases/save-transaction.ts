import { roundMoney } from "../../../../core/lib/round-money";
import { parseAmount } from "../../../../core/lib/text";
import { isCreditIncome } from "../is-credit-income";
import type { Transaction } from "../models/transaction";
import type { TransactionForm } from "../models/transaction-form";
import type { TransactionInput } from "../models/transaction-input";
import type { CreditRequestRepository } from "../repositories/credit-request-repository";
import type { TransactionRepository } from "../repositories/transaction-repository";

export function buildTransactionInput(form: TransactionForm): TransactionInput {
	return {
		type: form.type,
		amount: roundMoney(parseAmount(form.amount)),
		date: form.date,
		category: form.category,
		concept: form.concept.trim() || form.category,
		projectId: form.projectId || undefined,
	};
}

export class SaveTransactionUseCase {
	constructor(
		private readonly repository: TransactionRepository,
		private readonly credits: CreditRequestRepository,
	) {}

	/**
	 * Recibe un formulario ya validado; crea o edita un movimiento manual.
	 * Un ingreso por crédito da de alta el crédito y la API genera su ingreso en el libro.
	 */
	async execute(form: TransactionForm, current?: Transaction): Promise<void> {
		if (current?.automatic) {
			throw new Error("Los movimientos automáticos no se editan.");
		}

		// Al editar no se puede convertir un movimiento en crédito.
		if (!current && isCreditIncome(form)) {
			await this.credits.createCredit({
				lender: form.lender.trim(),
				amount: roundMoney(parseAmount(form.amount)),
				date: form.date,
				annualRate: parseAmount(form.annualRate),
				termMonths: parseAmount(form.termMonths),
			});
			return;
		}

		const input = buildTransactionInput(form);
		if (current) await this.repository.updateTransaction(current.id, input);
		else await this.repository.createTransaction(input);
	}
}
