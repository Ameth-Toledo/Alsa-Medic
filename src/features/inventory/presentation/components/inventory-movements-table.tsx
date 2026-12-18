import { ExternalLink, Package } from "lucide-react";
import Badge from "../../../../shared/components/kit/badge";
import { tableStyles, toneStyles } from "../../../../shared/components/kit/styles";
import type { InventoryMovementsTableProps } from "../models/inventory-movements-table-props";

export default function InventoryMovementsTable({
	rows,
}: InventoryMovementsTableProps) {
	return (
		<div className={tableStyles.scroll} tabIndex={0} role="region" aria-label="Movimientos de inventario">
			<table className={`${tableStyles.table} min-w-[860px]`}>
				<thead className={tableStyles.head}>
					<tr className={tableStyles.headRow}>
						<th className={tableStyles.th}>Fecha</th>
						<th className={tableStyles.th}>Producto</th>
						<th className={tableStyles.th}>Movimiento</th>
						<th className={`${tableStyles.th} text-right`}>Cantidad</th>
						<th className={tableStyles.th}>Detalle</th>
					</tr>
				</thead>
				<tbody>
					{rows.map((row) => {
						const { movement } = row;
						const isEntry = movement.type === "Entrada";

						return (
							<tr key={movement.id} className={tableStyles.row}>
								<td className={`${tableStyles.td} text-muted-foreground`}>
									{row.dateLabel}
								</td>
								<td className={tableStyles.td}>
									<div className="flex items-center gap-3">
										<span
											aria-hidden="true"
											className="grid size-8 shrink-0 place-items-center rounded-full border border-border bg-muted text-muted-foreground"
										>
											<Package className="size-4" />
										</span>
										<span className="max-w-56 truncate font-semibold text-foreground">
											{row.productName}
										</span>
									</div>
								</td>
								<td className={tableStyles.td}>
									<Badge tone={isEntry ? "green" : "red"}>
										{movement.type}
									</Badge>
								</td>
								<td
									className={`${tableStyles.td} ${tableStyles.amount} font-semibold ${isEntry ? toneStyles.positive : toneStyles.negative}`}
								>
									{row.quantityLabel}
								</td>
								<td className={`${tableStyles.td} text-muted-foreground`}>
									{row.saleHref ? (
										<a
											href={row.saleHref}
											aria-label={`Ver venta ${movement.saleFolio}`}
											className="inline-flex items-center gap-1 text-[#2A78D6] hover:underline"
										>
											{row.detail}
											<ExternalLink aria-hidden="true" className="size-3" />
										</a>
									) : (
										row.detail
									)}
								</td>
							</tr>
						);
					})}
				</tbody>
			</table>
		</div>
	);
}
