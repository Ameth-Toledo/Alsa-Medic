import { roundMoney } from "../../../core/lib/round-money";
import type { CreditCalculation } from "./models/credit-calculation";
import type { CreditCalculationMethod } from "./models/credit-calculation-method";

export function calculateCredit(
	amount: number,
	method: CreditCalculationMethod,
	annualRate: number,
	fixedTotal: number,
	termMonths: number,
): CreditCalculation {
	if (
		!Number.isFinite(amount) ||
		amount <= 0 ||
		!Number.isInteger(termMonths) ||
		termMonths <= 0
	) {
		return { installment: 0, totalToPay: 0, totalInterest: 0 };
	}

	if (method === "fixed") {
		const totalToPay =
			Number.isFinite(fixedTotal) && fixedTotal > 0 ? fixedTotal : 0;
		return {
			installment: roundMoney(totalToPay / termMonths),
			totalToPay: roundMoney(totalToPay),
			totalInterest: roundMoney(Math.max(0, totalToPay - amount)),
		};
	}

	const rate =
		Number.isFinite(annualRate) && annualRate >= 0 ? annualRate : 0;
	const monthlyRate = rate / 100 / 12;
	const installment =
		monthlyRate === 0
			? amount / termMonths
			: (amount * monthlyRate) /
				(1 - Math.pow(1 + monthlyRate, -termMonths));
	const totalToPay = roundMoney(installment * termMonths);

	return {
		installment: roundMoney(installment),
		totalToPay,
		totalInterest: roundMoney(Math.max(0, totalToPay - amount)),
	};
}
