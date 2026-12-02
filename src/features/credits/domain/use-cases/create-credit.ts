import { parseAmount } from "../../../../core/lib/text";
import { buildCreditSchedule } from "../build-credit-schedule";
import { calculateCredit } from "../calculate-credit";
import type { Credit } from "../models/credit";
import type { CreditForm } from "../models/credit-form";
import type { CreditMovement } from "../models/credit-movement";
import type { CreditRepository } from "../repositories/credit-repository";
import type { CreditMovementRepository } from "../repositories/credit-movement-repository";
import { validateCredit } from "../validate-credit";

export class CreateCreditUseCase {
	constructor(
		private readonly repository: CreditRepository,
		private readonly movements: CreditMovementRepository,
	) {}

	execute(form: CreditForm): Credit {
		const errors = validateCredit(form);
		const firstError = Object.values(errors)[0];
		if (firstError) throw new Error(firstError);

		const number =
			Math.max(0, ...this.repository.getCredits().map((item) => item.number)) +
			1;
		const amount = parseAmount(form.amount);
		const annualRate =
			form.calculationMethod === "rate" ? parseAmount(form.annualRate) : 0;
		const fixedTotal =
			form.calculationMethod === "fixed" ? parseAmount(form.fixedTotal) : 0;
		const termMonths = parseAmount(form.termMonths);
		const calculation = calculateCredit(
			amount,
			form.calculationMethod,
			annualRate,
			fixedTotal,
			termMonths,
		);
		const folio = `CRED-${String(number).padStart(3, "0")}`;
		const credit: Credit = {
			id: `credit-${number}`,
			number,
			folio,
			creditor: form.creditor.trim(),
			calculationMethod: form.calculationMethod,
			amount,
			annualRate,
			termMonths,
			installment: calculation.installment,
			totalToPay: calculation.totalToPay,
			totalInterest: calculation.totalInterest,
			date: form.date,
			notes: form.notes.trim() || undefined,
			schedule: buildCreditSchedule({
				amount,
				calculationMethod: form.calculationMethod,
				annualRate,
				totalToPay: calculation.totalToPay,
				installment: calculation.installment,
				termMonths,
				date: form.date,
			}),
			payments: [],
		};

		this.repository.saveCredit(credit);

		const movementNumber =
			Math.max(
				0,
				...this.movements.getMovements().map((movement) => movement.number),
			) + 1;
		const movement: CreditMovement = {
			id: `credit-movement-${movementNumber}`,
			number: movementNumber,
			folio: `MOV-${String(movementNumber).padStart(4, "0")}`,
			creditId: credit.id,
			creditFolio: credit.folio,
			type: "Ingreso",
			category: "Crédito recibido",
			date: credit.date,
			amount: credit.amount,
			concept: `Crédito recibido ${credit.folio}`,
		};
		this.movements.saveMovement(movement);

		return credit;
	}
}
