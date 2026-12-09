import { roundMoney } from "../../../core/lib/round-money";

/** Ingresos menos egresos, para comparar el libro antes y después de migrar. */
export function getLedgerBalance(entries: { type: string; amount: number }[]) {
	return roundMoney(
		entries.reduce(
			(total, entry) =>
				total + (entry.type.toLowerCase() === "ingreso" ? entry.amount : -entry.amount),
			0,
		),
	);
}
