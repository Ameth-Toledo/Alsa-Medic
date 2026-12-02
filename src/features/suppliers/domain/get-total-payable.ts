import { roundMoney } from "../../../core/lib/round-money";

/** Suma solo lo que se debe: un saldo a favor no resta deuda con otros proveedores. */
export function getTotalPayable(balances: number[]) {
	return roundMoney(balances.reduce((sum, balance) => sum + Math.max(0, balance), 0));
}
