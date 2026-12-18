import { formatDate } from "../../../../core/lib/format-date";
import { formatAmount } from "../../../../core/lib/format-amount";
import Badge from "../../../../shared/components/kit/badge";
import { tableStyles, toneStyles } from "../../../../shared/components/kit/styles";
import type { ProjectTransactionsTableProps } from "../models/project-transactions-table-props";

export default function ProjectTransactionsTable({ transactions }: ProjectTransactionsTableProps) {
	return (
		<div className={tableStyles.scroll} tabIndex={0} role="region" aria-label="Movimientos del proyecto">
			<table className={`${tableStyles.table} min-w-[560px]`}>
				<thead className={tableStyles.head}>
					<tr className={tableStyles.headRow}>
						<th className={tableStyles.th}>Fecha</th>
						<th className={tableStyles.th}>Concepto</th>
						<th className={tableStyles.th}>Categoría</th>
						<th className={`${tableStyles.th} text-right`}>Monto</th>
					</tr>
				</thead>
				<tbody>
					{transactions.map((item) => {
						const isIncome = item.type === "Ingreso";

						return (
							<tr key={item.id} className={tableStyles.row}>
								<td className={`${tableStyles.td} text-muted-foreground`}>
									{formatDate(item.date)}
								</td>
								<td className={`${tableStyles.td} text-foreground`}>
									<span className="block max-w-64 truncate" title={item.concept}>
										{item.concept}
									</span>
								</td>
								<td className={tableStyles.td}>
									<Badge>{item.category}</Badge>
								</td>
								<td
									className={`${tableStyles.td} ${tableStyles.amount} font-semibold ${isIncome ? toneStyles.positive : toneStyles.negative}`}
								>
									{formatAmount(item.amount)}
								</td>
							</tr>
						);
					})}
				</tbody>
			</table>
		</div>
	);
}
