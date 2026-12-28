import { formatAmount } from "../../../../core/lib/format-amount";
import { formatDate } from "../../../../core/lib/format-date";
import { tableStyles, toneStyles } from "../../../../shared/components/kit/styles";
import type { TaxesTableProps } from "../models/taxes-table-props";

export default function TaxesTable({
	purchases,
	totals,
}: TaxesTableProps) {
	return (
		<div className={tableStyles.scroll} tabIndex={0} role="region" aria-label="Impuestos">
			<table className={`${tableStyles.table} min-w-[1100px]`}>
				<thead className={tableStyles.head}>
					<tr className={tableStyles.headRow}>
						<th className={tableStyles.th}>Fecha</th>
						<th className={tableStyles.th}>Proveedor</th>
						<th className={tableStyles.th}>Concepto</th>
						<th className={`${tableStyles.th} text-right`}>Subtotal</th>
						<th className={`${tableStyles.th} text-right`}>Envío</th>
						<th className={`${tableStyles.th} text-right`}>IVA</th>
						<th className={`${tableStyles.th} text-right`}>Ret. IVA</th>
						<th className={`${tableStyles.th} text-right`}>Ret. ISR</th>
						<th className={`${tableStyles.th} text-right`}>Total</th>
					</tr>
				</thead>
				<tbody>
					{purchases.map((purchase) => (
						<tr key={purchase.id} className={tableStyles.row}>
							<td className={`${tableStyles.td} text-muted-foreground`}>
								{formatDate(purchase.date)}
							</td>
							<td className={tableStyles.td}>
								<span className="block max-w-56 truncate font-semibold text-foreground">
									{purchase.supplierName}
								</span>
							</td>
							<td className={`${tableStyles.td} whitespace-normal`}>
								<p
									className="line-clamp-2 max-w-[280px] text-muted-foreground"
									title={purchase.concept}
								>
									{purchase.concept}
								</p>
							</td>
							<td className={`${tableStyles.td} ${tableStyles.amount} text-foreground`}>
								{formatAmount(purchase.subtotal)}
							</td>
							<td className={`${tableStyles.td} ${tableStyles.amount} text-muted-foreground`}>
								{formatAmount(purchase.shipping)}
							</td>
							<td
								className={`${tableStyles.td} ${tableStyles.amount} ${
									purchase.iva > 0 ? toneStyles.positive : toneStyles.muted
								}`}
							>
								{formatAmount(purchase.iva)}
							</td>
							<td className={`${tableStyles.td} ${tableStyles.amount} text-foreground`}>
								{formatAmount(purchase.ivaWithheld)}
							</td>
							<td className={`${tableStyles.td} ${tableStyles.amount} text-foreground`}>
								{formatAmount(purchase.isrWithheld)}
							</td>
							<td className={`${tableStyles.td} ${tableStyles.amount} font-semibold text-foreground`}>
								{formatAmount(purchase.total)}
							</td>
						</tr>
					))}
				</tbody>
				<tfoot>
					<tr className="border-t border-border bg-muted/30">
						<td
							colSpan={3}
							className={`${tableStyles.td} font-semibold text-foreground`}
						>
							Totales
						</td>
						<td className={`${tableStyles.td} ${tableStyles.amount} font-semibold text-foreground`}>
							{formatAmount(totals.subtotal)}
						</td>
						<td className={`${tableStyles.td} ${tableStyles.amount} font-semibold text-foreground`}>
							{formatAmount(totals.shipping)}
						</td>
						<td
							className={`${tableStyles.td} ${tableStyles.amount} font-semibold ${
								totals.iva > 0 ? toneStyles.positive : toneStyles.muted
							}`}
						>
							{formatAmount(totals.iva)}
						</td>
						<td className={`${tableStyles.td} ${tableStyles.amount} font-semibold text-foreground`}>
							{formatAmount(totals.ivaWithheld)}
						</td>
						<td className={`${tableStyles.td} ${tableStyles.amount} font-semibold text-foreground`}>
							{formatAmount(totals.isrWithheld)}
						</td>
						<td className={`${tableStyles.td} ${tableStyles.amount} font-semibold text-foreground`}>
							{formatAmount(totals.total)}
						</td>
					</tr>
				</tfoot>
			</table>
		</div>
	);
}
