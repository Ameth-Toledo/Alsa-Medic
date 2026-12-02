import { roundMoney } from "../../../core/lib/round-money";
import type { Credit } from "./models/credit";
import type { CreditFigures } from "./models/credit-figures";

export function getCreditFigures(credit: Credit): CreditFigures {
	const paid = roundMoney(
		credit.payments.reduce((total, payment) => total + payment.amount, 0),
	);
	const principalPaid = roundMoney(
		credit.payments.reduce((total, payment) => total + payment.principal, 0),
	);
	const interestPaid = roundMoney(
		credit.payments.reduce((total, payment) => total + payment.interest, 0),
	);
	const balance = roundMoney(Math.max(0, credit.amount - principalPaid));

	return {
		paid,
		principalPaid,
		interestPaid,
		balance,
		isSettled: balance <= 0.004,
	};
}
