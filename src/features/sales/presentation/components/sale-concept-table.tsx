import { formatAmount } from "@/core/lib/format-amount";
import type { Sale } from "../../domain/models/sale";
import { tableStyles } from "@/shared/components/kit/styles";

export default function SaleConceptTable({ sale }: { sale: Sale }) {
	return (
		<div className={tableStyles.scroll} tabIndex={0} role="region" aria-label="Conceptos de la venta">
			<table className={`${tableStyles.table} min-w-[560px]`}>
				<thead className={tableStyles.head}>
					<tr className={tableStyles.headRow}>
						<th scope="col" className={tableStyles.th}>Descripción</th>
						<th scope="col" className={tableStyles.th}>Tipo</th>
						<th scope="col" className={`${tableStyles.th} text-right`}>Cant.</th>
						<th scope="col" className={`${tableStyles.th} text-right`}>Precio</th>
						<th scope="col" className={`${tableStyles.th} text-right`}>Importe</th>
					</tr>
				</thead>
				<tbody>
					{sale.concepts.map((concept, index) => (
						<tr key={`${concept.description}-${index}`} className={tableStyles.row}>
							<td className={`${tableStyles.tdWrap} whitespace-pre-line text-foreground`}>
								{concept.description}
							</td>
							<td className={tableStyles.td}>
								<span className={tableStyles.chip}>
									{concept.type}
								</span>
							</td>
							<td className={`${tableStyles.td} ${tableStyles.amount} text-foreground`}>
								{concept.quantity}
							</td>
							<td className={`${tableStyles.td} ${tableStyles.amount} text-foreground`}>
								{formatAmount(concept.unitPrice)}
							</td>
							<td className={`${tableStyles.td} ${tableStyles.amount} font-medium text-foreground`}>
								{formatAmount(concept.quantity * concept.unitPrice)}
							</td>
						</tr>
					))}
				</tbody>
				<tfoot>
					<tr className="border-t border-border">
						<td colSpan={4} className="px-3 py-3 text-right text-xs font-medium text-muted-foreground">
							Total
						</td>
						<td className="px-3 py-3 text-right text-sm font-semibold tabular-nums text-foreground">
							{formatAmount(sale.total)}
						</td>
					</tr>
				</tfoot>
			</table>
		</div>
	);
}
