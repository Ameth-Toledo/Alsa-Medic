import { formatAmount } from "./format-amount";
import { roundMoney } from "./round-money";

/** Igual que `formatAmount`, con `+` en los montos positivos. */
export function formatSignedAmount(value: number) {
	return `${roundMoney(value) > 0 ? "+" : ""}${formatAmount(value)}`;
}
