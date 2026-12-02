import { parseAmount } from "../../../../core/lib/text";
import { splitCreditPayment } from "../split-credit-payment";
import type { Credit } from "../models/credit";
import type { CreditMovement } from "../models/credit-movement";
import type { CreditPayment } from "../models/credit-payment";
import type { CreditPaymentForm } from "../models/credit-payment-form";
import type { CreditRepository } from "../repositories/credit-repository";
import type { CreditMovementRepository } from "../repositories/credit-movement-repository";
import { validateCreditPayment } from "../validate-credit-payment";

export class RegisterCreditPaymentUseCase {
	constructor(
		private readonly repository: CreditRepository,
		private readonly movements: CreditMovementRepository,
	) {}

	execute(creditId: string, form: CreditPaymentForm): Credit {
		const credit = this.repository
			.getCredits()
			.find((item) => item.id === creditId);
		if (!credit) throw new Error("No se encontró el crédito.");

		const errors = validateCreditPayment(form, credit);
		const firstError = Object.values(errors)[0];
		if (firstError) throw new Error(firstError);

		const amount = parseAmount(form.amount);
		const split = splitCreditPayment(credit, amount);
		const payment: CreditPayment = {
			id: `${credit.folio}-P-${credit.payments.length + 1}`,
			date: form.date,
			amount,
			principal: split.principal,
			interest: split.interest,
			method: form.method,
			note: form.note.trim() || undefined,
		};
		const updated: Credit = {
			...credit,
			payments: [...credit.payments, payment],
		};
		this.repository.saveCredit(updated);

		const number =
			Math.max(
				0,
				...this.movements.getMovements().map((movement) => movement.number),
			) + 1;
		const movement: CreditMovement = {
			id: `credit-movement-${number}`,
			number,
			folio: `MOV-${String(number).padStart(4, "0")}`,
			creditId: credit.id,
			creditFolio: credit.folio,
			type: "Egreso",
			category: "Pago de crédito",
			date: payment.date,
			amount: payment.amount,
			concept: `Pago de crédito ${credit.folio}`,
			paymentId: payment.id,
		};
		this.movements.saveMovement(movement);

		return updated;
	}
}
