import { roundMoney } from "../../../core/lib/round-money";
import type { CreditInstallment } from "./models/credit-installment";
import type { CreditScheduleInput } from "./models/credit-schedule-input";

function addMonths(date: string, months: number) {
	const [year, month, day] = date.split("-").map(Number);
	if (!year || !month || !day) return date;

	const next = new Date(year, month - 1 + months, day);
	const nextMonth = String(next.getMonth() + 1).padStart(2, "0");
	const nextDay = String(next.getDate()).padStart(2, "0");
	return `${next.getFullYear()}-${nextMonth}-${nextDay}`;
}

export function buildCreditSchedule(
	input: CreditScheduleInput,
): CreditInstallment[] {
	if (
		!Number.isInteger(input.termMonths) ||
		input.termMonths <= 0 ||
		input.amount <= 0
	) {
		return [];
	}

	const schedule: CreditInstallment[] = [];
	const totalInterest = Math.max(0, input.totalToPay - input.amount);
	let balance = input.amount;
	let interestPaid = 0;
	const monthlyRate = input.annualRate / 100 / 12;

	for (let number = 1; number <= input.termMonths; number += 1) {
		const isLast = number === input.termMonths;
		let interest: number;
		let principal: number;

		if (input.calculationMethod === "fixed") {
			interest = isLast
				? roundMoney(totalInterest - interestPaid)
				: roundMoney(totalInterest / input.termMonths);
			principal = isLast
				? balance
				: Math.min(balance, roundMoney(input.amount / input.termMonths));
		} else {
			interest = roundMoney(balance * monthlyRate);
			principal = isLast
				? balance
				: Math.min(
						balance,
						Math.max(0, roundMoney(input.installment - interest)),
					);
		}

		interestPaid = roundMoney(interestPaid + interest);
		balance = roundMoney(Math.max(0, balance - principal));

		schedule.push({
			number,
			dueDate: addMonths(input.date, number),
			amount: roundMoney(principal + interest),
			principal: roundMoney(principal),
			interest,
			balance,
		});
	}

	return schedule;
}
