import { parseAmount } from "../../../../core/lib/text";
import type { Credit } from "../models/credit";
import type { CreditPaymentForm } from "../models/credit-payment-form";
import type { CreditRepository } from "../repositories/credit-repository";
import { validateCreditPayment } from "../validate-credit-payment";

export class RegisterCreditPaymentUseCase {
	constructor(private readonly repository: CreditRepository) {}

	/** Valida contra el saldo actual del crédito; la API vuelve a comprobarlo y reparte capital e intereses. */
	async execute(creditId: string, form: CreditPaymentForm): Promise<Credit> {
		const credit = await this.repository.getCredit(creditId);
		if (!credit) throw new Error("No se encontró el crédito.");

		const firstError = Object.values(validateCreditPayment(form, credit))[0];
		if (firstError) throw new Error(firstError);

		return this.repository.registerPayment(creditId, {
			amount: parseAmount(form.amount),
			date: form.date,
			method: form.method,
			note: form.note.trim() || undefined,
		});
	}
}
