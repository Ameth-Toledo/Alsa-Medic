import { formatAmount } from "./format-amount";
import { roundMoney } from "./round-money";

/**
 * Resultado que puede quedar en contra (utilidad, balance, posición neta) sin mostrar signo menos:
 * `$1,200.00` a favor o `$1,200.00 de pérdida` en contra. `against` completa la frase.
 */
export function formatResult(value: number, against: string) {
	const amount = roundMoney(value);

	return amount < 0 ? `${formatAmount(-amount)} ${against}` : formatAmount(amount);
}
