import { formatAmount } from "@/core/lib/format-amount";
import type { Sale } from "../../domain/models/sale";

export default function SaleConceptTable({ sale }: { sale: Sale }) {
	return (
		<div className="overflow-x-auto">
			<table className="w-full min-w-[560px] text-left text-xs">
				<thead className="text-muted-foreground">
					<tr className="border-b border-border">
						<th className="py-2 pr-4 font-medium">Descripción</th>
						<th className="py-2 pr-4 font-medium">Tipo</th>
						<th className="py-2 pr-4 text-right font-medium">Cant.</th>
						<th className="py-2 pr-4 text-right font-medium">Precio</th>
						<th className="py-2 pl-4 text-right font-medium">Importe</th>
					</tr>
				</thead>
				<tbody>
					{sale.concepts.map((concept, index) => (
						<tr key={`${concept.description}-${index}`} className="border-b border-border last:border-0">
							<td className="whitespace-pre-line py-3 pr-4 text-foreground">
								{concept.description}
							</td>
							<td className="py-3 pr-4">
								<span className="inline-flex rounded-full bg-muted px-2 py-0.5 text-[10px] text-muted-foreground">
									{concept.type}
								</span>
							</td>
							<td className="py-3 pr-4 text-right tabular-nums text-foreground">
								{concept.quantity}
							</td>
							<td className="py-3 pr-4 text-right tabular-nums text-foreground">
								{formatAmount(concept.unitPrice)}
							</td>
							<td className="py-3 pl-4 text-right font-medium tabular-nums text-foreground">
								{formatAmount(concept.quantity * concept.unitPrice)}
							</td>
						</tr>
					))}
				</tbody>
				<tfoot>
					<tr className="border-t border-border">
						<td colSpan={4} className="pt-3 text-right text-xs font-medium text-muted-foreground">
							Total
						</td>
						<td className="pt-3 text-right text-sm font-semibold tabular-nums text-foreground">
							{formatAmount(sale.total)}
						</td>
					</tr>
				</tfoot>
			</table>
		</div>
	);
}
