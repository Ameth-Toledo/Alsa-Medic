import { roundMoney } from "../../../core/lib/round-money";
import type { Transaction } from "./models/transaction";
import type { TransactionTotals } from "./models/transaction-totals";

function sumByType(transactions: Transaction[], type: Transaction["type"]) {
	return roundMoney(
		transactions
			.filter((item) => item.type === type)
			.reduce((total, item) => total + item.amount, 0),
	);
}

/** Ingresos, egresos y balance de los movimientos recibidos. */
export function getTransactionTotals(transactions: Transaction[]): TransactionTotals {
	const income = sumByType(transactions, "Ingreso");
	const expense = sumByType(transactions, "Egreso");

	return { income, expense, balance: roundMoney(income - expense) };
}
