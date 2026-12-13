import { formatAmount } from "../../../../core/lib/format-amount";
import { formatDate } from "../../../../core/lib/format-date";
import { getSaleHref } from "../../../../core/lib/routes";
import { linkStyles, tableStyles, toneStyles } from "../../../../shared/components/kit/styles";
import type { ClientStatementEntry } from "../../domain/models/client-statement-entry";

/** Estado de cuenta con saldo corrido: cargo (venta), abono y saldo después de cada movimiento. */
export default function ClientStatementTable({ entries }: { entries: ClientStatementEntry[] }) {
	return (
		<div className="max-h-[32rem] overflow-auto" tabIndex={0} role="region" aria-label="Estado de cuenta con saldo corrido">
			<table className={`${tableStyles.table} min-w-[640px]`}>
				<caption className="sr-only">Estado de cuenta con saldo corrido</caption>
				<thead className={`${tableStyles.head} sticky top-0 z-10 bg-background`}>
					<tr className={tableStyles.headRow}>
						<th scope="col" className={tableStyles.th}>Fecha</th>
						<th scope="col" className={tableStyles.th}>Venta</th>
						<th scope="col" className={tableStyles.th}>Concepto</th>
						<th scope="col" className={`${tableStyles.th} text-right`}>Cargo</th>
						<th scope="col" className={`${tableStyles.th} text-right`}>Abono</th>
						<th scope="col" className={`${tableStyles.th} text-right`}>Saldo</th>
					</tr>
				</thead>
				<tbody>
					{entries.map((entry) => (
						<tr key={entry.key} className={tableStyles.row}>
							<td className={tableStyles.td}>{formatDate(entry.date)}</td>
							<td className={tableStyles.td}>
								<a href={getSaleHref(entry.reference)} className={linkStyles}>
									{entry.reference}
								</a>
							</td>
							<td className={`${tableStyles.td} !whitespace-normal`}>
								{entry.detail}
							</td>
							<td className={`${tableStyles.td} ${tableStyles.amount}`}>
								{entry.charge > 0 ? formatAmount(entry.charge) : <><span aria-hidden="true">—</span><span className="sr-only">Sin cargo</span></>}
							</td>
							<td className={`${tableStyles.td} ${tableStyles.amount} ${entry.payment > 0 ? toneStyles.positive : ""}`}>
								{entry.payment > 0 ? formatAmount(entry.payment) : <><span aria-hidden="true">—</span><span className="sr-only">Sin abono</span></>}
							</td>
							<td className={`${tableStyles.td} ${tableStyles.amount} font-semibold`}>
								{formatAmount(entry.balance)}
							</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}
