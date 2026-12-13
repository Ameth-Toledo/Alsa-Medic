import { roundMoney } from "./round-money";

const formatter = new Intl.NumberFormat("es-MX", {
	minimumFractionDigits: 2,
	maximumFractionDigits: 2,
});

/**
 * Único formato de dinero de la app: `$1,234.00`. El sistema no muestra números negativos:
 * lo que quedaría por debajo de cero se ve como `$0.00`. Los egresos se muestran en positivo;
 * su tipo (etiqueta y color) dice que restan.
 */
export function formatAmount(value: number) {
	return `$${formatter.format(Math.max(0, roundMoney(value)))}`;
}
