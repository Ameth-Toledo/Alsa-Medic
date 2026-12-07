import { parseAmount } from "../../../../core/lib/text";
import type { Credit } from "../models/credit";
import type { CreditForm } from "../models/credit-form";
import type { CreditInput } from "../models/credit-input";
import type { CreditRepository } from "../repositories/credit-repository";
import { validateCredit } from "../validate-credit";

export function buildCreditInput(form: CreditForm): CreditInput {
	return {
		creditor: form.creditor.trim(),
		calculationMethod: form.calculationMethod,
		amount: parseAmount(form.amount),
		annualRate: form.calculationMethod === "rate" ? parseAmount(form.annualRate) : undefined,
		fixedTotal: form.calculationMethod === "fixed" ? parseAmount(form.fixedTotal) : undefined,
		termMonths: parseAmount(form.termMonths),
		date: form.date,
		notes: form.notes.trim() || undefined,
	};
}

export class CreateCreditUseCase {
	constructor(private readonly repository: CreditRepository) {}

	async execute(form: CreditForm): Promise<Credit> {
		const firstError = Object.values(validateCredit(form))[0];
		if (firstError) throw new Error(firstError);

		return this.repository.createCredit(buildCreditInput(form));
	}
}
