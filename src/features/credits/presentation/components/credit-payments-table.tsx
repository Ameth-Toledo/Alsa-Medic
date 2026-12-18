import { formatAmount } from "../../../../core/lib/format-amount";
import { formatDate } from "../../../../core/lib/format-date";
import { tableStyles } from "../../../../shared/components/kit/styles";
import type { CreditPayment } from "../../domain/models/credit-payment";

export default function CreditPaymentsTable({ payments }: { payments: CreditPayment[] }) {
	return (
		<div className={tableStyles.scroll} tabIndex={0} role="region" aria-label="Pagos realizados">
			<table className={`${tableStyles.table} min-w-[560px]`}>
				<caption className="sr-only">Pagos realizados</caption>
				<thead className={tableStyles.head}>
					<tr className={tableStyles.headRow}>
						<th scope="col" className={tableStyles.th}>Fecha</th>
						<th scope="col" className={tableStyles.th}>Método</th>
						<th scope="col" className={`${tableStyles.th} text-right`}>Monto</th>
						<th scope="col" className={`${tableStyles.th} text-right`}>Capital</th>
						<th scope="col" className={`${tableStyles.th} text-right`}>Interés</th>
					</tr>
				</thead>
				<tbody>
					{[...payments]
						.sort((left, right) => right.date.localeCompare(left.date))
						.map((payment) => (
							<tr key={payment.id} className={tableStyles.row}>
								<td className={tableStyles.td}>{formatDate(payment.date)}</td>
								<td className={tableStyles.td}>{payment.method}</td>
								<td className={`${tableStyles.td} ${tableStyles.amount} font-medium text-foreground`}>{formatAmount(payment.amount)}</td>
								<td className={`${tableStyles.td} ${tableStyles.amount}`}>{formatAmount(payment.principal)}</td>
								<td className={`${tableStyles.td} ${tableStyles.amount}`}>{formatAmount(payment.interest)}</td>
							</tr>
						))}
				</tbody>
			</table>
		</div>
	);
}
