import { FileDown, Pencil } from "lucide-react";
import { formatAmount } from "../../../../core/lib/format-amount";
import { iconButtonStyles, tableStyles } from "../../../../shared/components/kit/styles";
import { formatQuotationDate } from "../format-quotation-date";
import type { QuotationsTableProps } from "../models/quotations-table-props";
import QuotationStatusBadge from "./quotation-status-badge";

export default function QuotationsTable({ rows, onPrint, onEdit }: QuotationsTableProps) {
	return (
		<div className={tableStyles.scroll} tabIndex={0} role="region" aria-label="Cotizaciones">
			<table className={`${tableStyles.table} min-w-[820px]`}>
				<thead className={tableStyles.head}>
					<tr className={tableStyles.headRow}>
						<th className={tableStyles.th}>Folio</th>
						<th className={tableStyles.th}>Fecha</th>
						<th className={tableStyles.th}>Cliente</th>
						<th className={`${tableStyles.th} text-right`}>Conceptos</th>
						<th className={`${tableStyles.th} text-right`}>Total</th>
						<th className={tableStyles.th}>Estado</th>
						<th className={`${tableStyles.th} text-right`}>Acciones</th>
					</tr>
				</thead>
				<tbody>
					{rows.map(({ quotation, total, conceptCount, detailHref }) => (
						// Toda la fila abre el detalle, igual que en Ventas.
						<tr key={quotation.id} className={tableStyles.clickableRow}>
							<td className={tableStyles.td}>
								<a href={detailHref} className={tableStyles.stretchedLink}>
									{quotation.folio}
								</a>
							</td>
							<td className={`${tableStyles.td} text-muted-foreground`}>
								{formatQuotationDate(quotation.date)}
							</td>
							<td className={`${tableStyles.td} max-w-[260px] truncate text-foreground`}>
								{quotation.clientName}
							</td>
							<td className={`${tableStyles.td} ${tableStyles.amount} text-muted-foreground`}>
								{conceptCount}
							</td>
							<td
								className={`${tableStyles.td} ${tableStyles.amount} font-semibold text-foreground`}
							>
								{formatAmount(total)}
							</td>
							<td className={tableStyles.td}>
								<QuotationStatusBadge status={quotation.status} />
							</td>
							<td className={`${tableStyles.td} text-right`}>
								<div className="inline-flex gap-1">
									<button
										type="button"
										onClick={() => onPrint(quotation)}
										aria-label={`Generar PDF de ${quotation.folio}`}
										title="Generar PDF"
										className={`${iconButtonStyles} w-auto gap-1 px-2 text-[11px] font-medium`}
									>
										<FileDown aria-hidden="true" className="size-4" />
										PDF
									</button>
									<button
										type="button"
										onClick={() => onEdit(quotation)}
										aria-label={`Editar ${quotation.folio}`}
										title="Editar"
										className={iconButtonStyles}
									>
										<Pencil aria-hidden="true" className="size-4" />
									</button>
								</div>
							</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}
