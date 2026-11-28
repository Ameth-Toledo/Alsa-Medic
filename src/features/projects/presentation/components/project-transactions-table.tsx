import { formatDate } from "../../../../core/lib/format-date";
import { formatSignedMoney } from "../../../../core/lib/format-money";
import Badge from "../../../../shared/components/kit/badge";
import { tableStyles, toneStyles } from "../../../../shared/components/kit/styles";
import type { Transaction } from "../../../transactions/domain/models/transaction";

export default function ProjectTransactionsTable({
	transactions,
}: {
	transactions: Transaction[];
}) {
	return (
		<div className="overflow-x-auto">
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
									{formatSignedMoney(isIncome ? item.amount : -item.amount)}
								</td>
							</tr>
						);
					})}
				</tbody>
			</table>
		</div>
	);
}
