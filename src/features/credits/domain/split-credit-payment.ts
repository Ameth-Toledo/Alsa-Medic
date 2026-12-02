import { roundMoney } from "../../../core/lib/round-money";
import { getCreditFigures } from "./get-credit-figures";
import type { Credit } from "./models/credit";
import type { CreditPaymentSplit } from "./models/credit-payment-split";

function getStartIndex(credit: Credit, paid: number) {
	let cumulative = 0;

	for (let index = 0; index < credit.schedule.length; index += 1) {
		const installment = credit.schedule[index];
		if (roundMoney(cumulative + installment.amount) > paid + 0.004) {
			return index;
		}
		cumulative = roundMoney(cumulative + installment.amount);
	}

	return Math.max(0, credit.schedule.length - 1);
}

export function splitCreditPayment(
	credit: Credit,
	amount: number,
): CreditPaymentSplit {
	const { balance, paid, isSettled } = getCreditFigures(credit);
	const applied = roundMoney(Math.min(Math.max(0, amount), balance));

	if (applied <= 0) return { principal: 0, interest: 0 };
	if (isSettled || applied >= balance - 0.004) {
		return { principal: balance, interest: 0 };
	}

	const startIndex = getStartIndex(credit, paid);
	let remaining = applied;
	let principal = 0;
	let interest = 0;

	for (
		let index = startIndex;
		index < credit.schedule.length && remaining > 0;
		index += 1
	) {
		const installment = credit.schedule[index];
		const interestPortion = Math.min(remaining, installment.interest);
		interest = roundMoney(interest + interestPortion);
		remaining = roundMoney(remaining - interestPortion);

		const principalPortion = Math.min(remaining, installment.principal);
		principal = roundMoney(principal + principalPortion);
		remaining = roundMoney(remaining - principalPortion);
	}

	if (remaining > 0) {
		const extraPrincipal = Math.min(remaining, roundMoney(balance - principal));
		principal = roundMoney(principal + extraPrincipal);
	}

	return { principal, interest };
}
