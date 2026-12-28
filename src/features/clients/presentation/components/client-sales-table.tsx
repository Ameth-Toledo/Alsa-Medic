import { formatAmount } from "../../../../core/lib/format-amount";
import { formatDate } from "../../../../core/lib/format-date";
import { getSaleHref } from "../../../../core/lib/routes";
import Badge from "../../../../shared/components/kit/badge";
import { tableStyles, toneStyles } from "../../../../shared/components/kit/styles";
import type { ClientAccountSale } from "../../domain/models/client-account-sale";

export default function ClientSalesTable({ sales }: { sales: ClientAccountSale[] }) {
	return (
		<div className={tableStyles.scroll} tabIndex={0} role="region" aria-label="Ventas del cliente">
			<table className={`${tableStyles.table} min-w-[560px]`}>
				<caption className="sr-only">Ventas del cliente</caption>
				<thead className={tableStyles.head}>
					<tr className={tableStyles.headRow}>
						<th scope="col" className={tableStyles.th}>Venta</th>
						<th scope="col" className={tableStyles.th}>Fecha</th>
						<th scope="col" className={`${tableStyles.th} text-right`}>Total</th>
						<th scope="col" className={`${tableStyles.th} text-right`}>Abonado</th>
						<th scope="col" className={`${tableStyles.th} text-right`}>Saldo</th>
					</tr>
				</thead>
				<tbody>
					{[...sales]
						.sort((left, right) => right.date.localeCompare(left.date) || right.folio.localeCompare(left.folio))
						.map((sale) => (
							<tr key={sale.folio} className={tableStyles.clickableRow}>
								<td className={tableStyles.td}>
									<a href={getSaleHref(sale.folio)} className={tableStyles.stretchedLink}>
										{sale.folio}
									</a>
								</td>
								<td className={tableStyles.td}>{formatDate(sale.date)}</td>
								<td className={`${tableStyles.td} ${tableStyles.amount}`}>{formatAmount(sale.total)}</td>
								<td className={`${tableStyles.td} ${tableStyles.amount}`}>{formatAmount(sale.paid + sale.credited)}</td>
								<td
									className={`${tableStyles.td} ${tableStyles.amount} font-semibold ${sale.balance > 0 ? toneStyles.negative : toneStyles.positive}`}
								>
									{sale.balance > 0 ? formatAmount(sale.balance) : <Badge tone="green">Pagada</Badge>}
								</td>
							</tr>
						))}
				</tbody>
			</table>
		</div>
	);
}
