import { roundMoney } from "../../../../core/lib/round-money";
import { buildCreditSchedule } from "../../../../features/credits/domain/build-credit-schedule";
import { calculateCredit } from "../../../../features/credits/domain/calculate-credit";
import type { Credit } from "../../../../features/credits/domain/models/credit";
import type { CreditCalculationMethod } from "../../../../features/credits/domain/models/credit-calculation-method";
import type { CreditPayment } from "../../../../features/credits/domain/models/credit-payment";
import { creditPaymentMethods } from "../../../../features/credits/domain/models/credit-payment-method";
import type { Transaction } from "../../../../features/transactions/domain/models/transaction";
import { cleanText } from "../clean-text";
import { getFolioNumber } from "../get-folio-number";
import type { LegacyCredit } from "../models/legacy-credit";
import type { LegacyTransaction } from "../models/legacy-transaction";
import type { MappedCredits } from "../models/mapped-credits";
import type { MigrationWarnings } from "../models/migration-warnings";
import type { MovementNumbers } from "../models/movement-numbers";
import { normalizeMethod } from "../normalize-method";

function getMethod(credit: LegacyCredit): CreditCalculationMethod {
	if (credit.mode === "importe") return "fixed";
	if (credit.mode === "tasa") return "rate";
	return (credit.tasa ?? 0) > 0 ? "rate" : "fixed";
}

function toTransaction(
	txn: LegacyTransaction,
	number: number,
	type: Transaction["type"],
	category: string,
	fallbackConcept: string,
): Transaction {
	return {
		id: txn.id,
		number,
		date: txn.date,
		type,
		amount: roundMoney(txn.amount),
		category,
		concept: cleanText(txn.desc) ?? fallbackConcept,
		automatic: true,
		projectId: cleanText(txn.projectId),
	};
}

/**
 * Cada crédito trae su amortización calculada con las reglas del sistema nuevo.
 * El dinero recibido y los pagos quedan como movimientos de Créditos y también
 * como ingresos y egresos del libro (Bancos los lee de ahí).
 */
export function mapLegacyCredits(
	credits: LegacyCredit[],
	txns: LegacyTransaction[],
	numbers: MovementNumbers,
	consumed: Set<string>,
	warnings: MigrationWarnings,
): MappedCredits {
	const result: MappedCredits = { credits: [], movements: [], transactions: [] };

	credits.forEach((legacy, index) => {
		const calculationMethod = getMethod(legacy);
		const annualRate = calculationMethod === "rate" ? legacy.tasa ?? 0 : 0;
		const calculation = calculateCredit(
			legacy.monto,
			calculationMethod,
			annualRate,
			calculationMethod === "fixed" ? legacy.totalPagar ?? legacy.monto : 0,
			legacy.plazo,
		);
		const folio = legacy.folio;
		const number = getFolioNumber(folio, index + 1);

		const payments = (legacy.pagos ?? []).map(
			(payment): CreditPayment => ({
				id: payment.id,
				date: payment.date,
				amount: roundMoney(payment.amount),
				principal: roundMoney(payment.capital ?? payment.amount - (payment.interes ?? 0)),
				interest: roundMoney(payment.interes ?? 0),
				method: normalizeMethod(undefined, creditPaymentMethods, "Transferencia", warnings, "Pagos de créditos"),
				note: cleanText(payment.note),
			}),
		);

		const credit: Credit = {
			id: legacy.id,
			number,
			folio,
			creditor: legacy.acreedor.trim(),
			calculationMethod,
			amount: roundMoney(legacy.monto),
			annualRate,
			termMonths: legacy.plazo,
			installment: calculation.installment,
			totalToPay: calculation.totalToPay,
			totalInterest: calculation.totalInterest,
			date: legacy.fechaInicio,
			notes: cleanText(legacy.note),
			schedule: buildCreditSchedule({
				amount: roundMoney(legacy.monto),
				calculationMethod,
				annualRate,
				totalToPay: calculation.totalToPay,
				installment: calculation.installment,
				termMonths: legacy.plazo,
				date: legacy.fechaInicio,
			}),
			payments,
		};
		result.credits.push(credit);

		const incomeTxn = txns.find((txn) => txn.ref === `cred:${legacy.id}`);
		if (incomeTxn) consumed.add(incomeTxn.id);
		const incomeNumber = incomeTxn ? getFolioNumber(incomeTxn.folio, 0) : numbers.next();
		result.movements.push({
			id: `credit-movement-${incomeNumber}`,
			number: incomeNumber,
			folio: `MOV-${String(incomeNumber).padStart(4, "0")}`,
			creditId: credit.id,
			creditFolio: credit.folio,
			type: "Ingreso",
			category: "Crédito recibido",
			date: incomeTxn?.date ?? credit.date,
			amount: credit.amount,
			concept: `Crédito recibido ${credit.folio}`,
		});
		if (incomeTxn) {
			result.transactions.push(
				toTransaction(incomeTxn, incomeNumber, "Ingreso", "Crédito recibido", `Crédito de ${credit.creditor} (${credit.folio})`),
			);
		}

		payments.forEach((payment) => {
			const txn = txns.find((item) => item.ref === `credpay:${payment.id}`);
			if (txn) consumed.add(txn.id);
			const paymentNumber = txn ? getFolioNumber(txn.folio, 0) : numbers.next();
			result.movements.push({
				id: `credit-movement-${paymentNumber}`,
				number: paymentNumber,
				folio: `MOV-${String(paymentNumber).padStart(4, "0")}`,
				creditId: credit.id,
				creditFolio: credit.folio,
				type: "Egreso",
				category: "Pago de crédito",
				date: payment.date,
				amount: payment.amount,
				concept: `Pago de crédito ${credit.folio}`,
				paymentId: payment.id,
			});
			if (txn) {
				result.transactions.push(
					toTransaction(txn, paymentNumber, "Egreso", "Pago de crédito", `Pago crédito ${credit.folio} (${credit.creditor})`),
				);
			}
		});
	});

	return result;
}
