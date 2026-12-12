import type { Credit } from "./credit";
import type { CreditFigures } from "./credit-figures";
import type { CreditInstallmentRow } from "./credit-installment-row";

export interface CreditDetail {
	credit: Credit;
	figures: CreditFigures;
	installments: CreditInstallmentRow[];
	/** Cuota que sigue por pagar; `undefined` si el crédito está liquidado. */
	nextInstallment?: CreditInstallmentRow;
	/** Lo que falta por pagar entre capital e intereses. */
	toPay: number;
}
