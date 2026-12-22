import { formatDate } from "../../../../core/lib/format-date";
import { formatAmount } from "../../../../core/lib/format-amount";
import Badge from "../../../../shared/components/kit/badge";
import { tableStyles, toneStyles } from "../../../../shared/components/kit/styles";
import type { RecentTransactionsTableProps } from "../models/recent-transactions-table-props";

export default function RecentTransactionsTable({
	movements,
}: RecentTransactionsTableProps) {
	return (
		<div className={tableStyles.scroll} tabIndex={0} role="region" aria-label="Movimientos recientes">
			<table className={`${tableStyles.table} min-w-[640px]`}>
				<thead className={tableStyles.head}>
					<tr className={tableStyles.headRow}>
						<th className={tableStyles.th}>Fecha</th>
						<th className={tableStyles.th}>Concepto</th>
						<th className={tableStyles.th}>Categoría</th>
						<th className={`${tableStyles.th} text-right`}>Entrada</th>
						<th className={`${tableStyles.th} text-right`}>Salida</th>
					</tr>
				</thead>
				<tbody>
					{movements.map((item) => {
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
									{item.code && (
										<span className="block text-[11px] text-muted-foreground">
											{item.code}
										</span>
									)}
								</td>
								<td className={tableStyles.td}>
									<Badge>{item.category}</Badge>
								</td>
								<td
									className={`${tableStyles.td} ${tableStyles.amount} ${isIncome ? `font-semibold ${toneStyles.positive}` : toneStyles.muted}`}
								>
									{isIncome ? `+${formatAmount(item.amount)}` : "—"}
								</td>
								<td
									className={`${tableStyles.td} ${tableStyles.amount} ${isIncome ? toneStyles.muted : `font-semibold ${toneStyles.negative}`}`}
								>
									{isIncome ? "—" : formatAmount(item.amount)}
								</td>
							</tr>
						);
					})}
				</tbody>
			</table>
		</div>
	);
}
