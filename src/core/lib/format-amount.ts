import { roundMoney } from "./round-money";

const formatter = new Intl.NumberFormat("es-MX", {
	minimumFractionDigits: 2,
	maximumFractionDigits: 2,
});

/** Único formato de dinero de la app: `$1,234.00` y `-$1,234.00`; nunca `-$0.00`. */
export function formatAmount(value: number) {
	const amount = roundMoney(value);
	const sign = amount <= -0.005 ? "-" : "";

	return `${sign}$${formatter.format(Math.abs(amount))}`;
}
