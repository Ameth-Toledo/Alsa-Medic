import { formatAmount } from "@/core/lib/format-amount";
import { Eye } from "lucide-react";
import { getSaleBalance, getSaleStatus } from "../../domain/sale-status-rules";
import { formatSaleDate } from "../format-sale-date";
import { tableStyles } from "@/shared/components/kit/styles";
import type { SalesTableProps } from "../models/sales-table-props";
import SaleStatusBadge from "./sale-status-badge";

function getSaleHref(folio: string) {
	return `/ventas/detalle?folio=${encodeURIComponent(folio)}`;
}

const actionButton =
	"relative z-10 inline-flex size-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export default function SalesTable({ sales }: SalesTableProps) {
	return (
		<div className={tableStyles.scroll} tabIndex={0} role="region" aria-label="Ventas">
			<table className={`${tableStyles.table} min-w-[960px]`}>
				<thead className={tableStyles.head}>
					<tr className={tableStyles.headRow}>
						<th scope="col" className={tableStyles.th}>Folio</th>
						<th scope="col" className={tableStyles.th}>Cotización</th>
						<th scope="col" className={tableStyles.th}>Fecha</th>
						<th scope="col" className={tableStyles.th}>Cliente</th>
						<th scope="col" className={tableStyles.th}>Proyecto</th>
						<th scope="col" className={`${tableStyles.th} text-right`}>Total</th>
						<th scope="col" className={`${tableStyles.th} text-right`}>Abonado</th>
						<th scope="col" className={`${tableStyles.th} text-right`}>Saldo</th>
						<th scope="col" className={tableStyles.th}>Estado</th>
						<th scope="col" className={`${tableStyles.th} text-right`}>Acciones</th>
					</tr>
				</thead>
				<tbody>
					{sales.map((sale) => {
						const balance = getSaleBalance(sale);

						return (
							// Toda la fila abre el detalle, igual que en Proyectos y Proveedores.
							<tr key={sale.folio} className={tableStyles.clickableRow}>
								<td className={tableStyles.td}>
									<a href={getSaleHref(sale.folio)} className={tableStyles.stretchedLink}>
										{sale.folio}
									</a>
								</td>
								<td className={`${tableStyles.td} text-muted-foreground`}>
									{sale.quotationFolio ?? "—"}
								</td>
								<td className={`${tableStyles.td} text-muted-foreground`}>
									{formatSaleDate(sale.date)}
								</td>
								<td className={`${tableStyles.td} text-foreground`}>{sale.client}</td>
								<td className={tableStyles.td}>
									{sale.project ? (
										<span className={tableStyles.chip}>
											{sale.project}
										</span>
									) : (
										<span className="text-muted-foreground">—</span>
									)}
								</td>
								<td className={`${tableStyles.td} whitespace-nowrap text-right font-medium text-foreground`}>
									{formatAmount(sale.total)}
								</td>
								<td
									className={`${tableStyles.td} ${tableStyles.amount} font-medium ${
										sale.paid > 0
											? "text-emerald-600 dark:text-emerald-400"
											: "text-muted-foreground"
									}`}
								>
									{formatAmount(sale.paid)}
								</td>
								<td
									className={`${tableStyles.td} ${tableStyles.amount} font-medium ${
										balance > 0
											? "text-red-600 dark:text-red-400"
											: "text-muted-foreground"
									}`}
								>
									{formatAmount(balance)}
								</td>
								<td className={tableStyles.td}>
									<SaleStatusBadge status={getSaleStatus(sale)} />
								</td>
								<td className={`${tableStyles.td} text-right`}>
									<a
										href={getSaleHref(sale.folio)}
										aria-label={`Ver detalle de ${sale.folio}`}
										title="Ver detalle"
										className={actionButton}
									>
										<Eye aria-hidden="true" className="size-4" />
									</a>
								</td>
							</tr>
						);
					})}
				</tbody>
			</table>
		</div>
	);
}
