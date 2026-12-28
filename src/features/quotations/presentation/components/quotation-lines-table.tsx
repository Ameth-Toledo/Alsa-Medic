import { formatAmount } from "../../../../core/lib/format-amount";
import { tableStyles } from "../../../../shared/components/kit/styles";
import type { QuotationLinesTableProps } from "../models/quotation-lines-table-props";

export default function QuotationLinesTable({ lines, totals, ivaRate }: QuotationLinesTableProps) {
	const footRow = "border-t border-border";
	return (
		<div className={tableStyles.scroll} tabIndex={0} role="region" aria-label="Conceptos de la cotización">
			<table className={`${tableStyles.table} min-w-[560px]`}>
				<thead className={tableStyles.head}>
					<tr className={tableStyles.headRow}>
						<th className={tableStyles.th}>Descripción</th>
						<th className={`${tableStyles.th} text-right`}>Cant.</th>
						<th className={`${tableStyles.th} text-right`}>Precio</th>
						<th className={`${tableStyles.th} text-right`}>Importe</th>
					</tr>
				</thead>
				<tbody>
					{lines.map((line, index) => (
						<tr key={`${index}-${line.description}`} className={tableStyles.row}>
							{/* La descripción puede ocupar varias líneas. */}
							<td className="min-w-[16rem] whitespace-pre-line break-words px-3 py-3 align-top text-foreground">
								{line.description}
							</td>
							<td className={`${tableStyles.td} ${tableStyles.amount} align-top text-muted-foreground`}>
								{line.quantity}
							</td>
							<td className={`${tableStyles.td} ${tableStyles.amount} align-top text-muted-foreground`}>
								{formatAmount(line.unitPrice)}
							</td>
							<td className={`${tableStyles.td} ${tableStyles.amount} align-top font-medium text-foreground`}>
								{formatAmount(line.quantity * line.unitPrice)}
							</td>
						</tr>
					))}
				</tbody>
				<tfoot>
					<tr className={footRow}>
						<td colSpan={3} className={`${tableStyles.td} text-right text-muted-foreground`}>
							Subtotal
						</td>
						<td className={`${tableStyles.td} ${tableStyles.amount} text-foreground`}>
							{formatAmount(totals.subtotal)}
						</td>
					</tr>
					{totals.iva > 0 && (
						<tr>
							<td colSpan={3} className={`${tableStyles.td} text-right text-muted-foreground`}>
								IVA ({ivaRate}%)
							</td>
							<td className={`${tableStyles.td} ${tableStyles.amount} text-foreground`}>
								{formatAmount(totals.iva)}
							</td>
						</tr>
					)}
					<tr className={footRow}>
						<td colSpan={3} className={`${tableStyles.td} text-right font-semibold text-foreground`}>
							Total
						</td>
						<td className={`${tableStyles.td} ${tableStyles.amount} text-sm font-semibold text-foreground`}>
							{formatAmount(totals.total)}
						</td>
					</tr>
				</tfoot>
			</table>
		</div>
	);
}
