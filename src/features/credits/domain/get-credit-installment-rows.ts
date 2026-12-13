import { roundMoney } from "../../../core/lib/round-money";
import type { Credit } from "./models/credit";
import type { CreditInstallmentRow } from "./models/credit-installment-row";

/**
 * Marca cada cuota de la tabla de amortización: está pagada cuando el capital ya abonado
 * cubre el capital acumulado hasta esa cuota; si no y su fecha ya pasó, está vencida.
 * `today` es AAAA-MM-DD.
 */
export function getCreditInstallmentRows(credit: Credit, today: string): CreditInstallmentRow[] {
	const principalPaid = roundMoney(credit.payments.reduce((total, payment) => total + payment.principal, 0));
	// El cronograma puede diferir un centavo del monto por redondeo; con el capital cubierto, todo está pagado.
	const isSettled = roundMoney(credit.amount - principalPaid) <= 0.004;
	let scheduledPrincipal = 0;

	return credit.schedule.map((installment) => {
		scheduledPrincipal = roundMoney(scheduledPrincipal + installment.principal);
		const isPaid = isSettled || principalPaid + 0.005 >= scheduledPrincipal;

		return {
			...installment,
			state: isPaid ? "Pagada" : installment.dueDate < today ? "Vencida" : "Pendiente",
		};
	});
}
