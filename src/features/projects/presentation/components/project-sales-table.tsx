import { formatDate } from "../../../../core/lib/format-date";
import { formatAmount } from "../../../../core/lib/format-amount";
import Badge from "../../../../shared/components/kit/badge";
import { tableStyles, toneStyles } from "../../../../shared/components/kit/styles";
import type { ProjectSalesTableProps } from "../models/project-sales-table-props";
import { getSaleBalance } from "../../../sales/domain/sale-status-rules";

export default function ProjectSalesTable({ sales }: ProjectSalesTableProps) {
	return (
		<div className="overflow-x-auto">
			<table className={`${tableStyles.table} min-w-[640px]`}>
				<thead className={tableStyles.head}>
					<tr className={tableStyles.headRow}>
						<th className={tableStyles.th}>Folio</th>
						<th className={tableStyles.th}>Fecha</th>
						<th className={tableStyles.th}>Cliente</th>
						<th className={`${tableStyles.th} text-right`}>Total</th>
						<th className={`${tableStyles.th} text-right`}>Saldo</th>
						<th className={tableStyles.th}>Estado</th>
					</tr>
				</thead>
				<tbody>
					{sales.map((sale) => {
						const balance = getSaleBalance(sale);

						return (
							<tr key={sale.folio} className={tableStyles.row}>
								<td className={`${tableStyles.td} font-semibold text-foreground`}>
									{sale.folio}
								</td>
								<td className={`${tableStyles.td} text-muted-foreground`}>
									{formatDate(sale.date)}
								</td>
								<td className={`${tableStyles.td} text-foreground`}>{sale.client}</td>
								<td className={`${tableStyles.td} ${tableStyles.amount} text-foreground`}>
									{formatAmount(sale.total)}
								</td>
								<td
									className={`${tableStyles.td} ${tableStyles.amount} ${balance > 0 ? `font-semibold ${toneStyles.negative}` : toneStyles.muted}`}
								>
									{formatAmount(balance)}
								</td>
								<td className={tableStyles.td}>
									<Badge tone={balance > 0 ? "amber" : "green"}>
										{balance > 0 ? "Pendiente" : "Pagada"}
									</Badge>
								</td>
							</tr>
						);
					})}
				</tbody>
			</table>
		</div>
	);
}
