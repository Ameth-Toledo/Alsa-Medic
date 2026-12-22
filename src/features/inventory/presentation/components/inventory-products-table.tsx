import { ArrowDown, ArrowUp, Package, Pencil, Trash2 } from "lucide-react";
import { formatAmount } from "../../../../core/lib/format-amount";
import Badge from "../../../../shared/components/kit/badge";
import {
	iconButtonStyles,
	tableStyles,
	toneStyles,
} from "../../../../shared/components/kit/styles";
import type { InventoryProductsTableProps } from "../models/inventory-products-table-props";

export default function InventoryProductsTable({
	rows,
	onMovement,
	onEdit,
	onDelete,
}: InventoryProductsTableProps) {
	return (
		<div className={tableStyles.scroll} tabIndex={0} role="region" aria-label="Productos de inventario">
			<table className={`${tableStyles.table} min-w-[1180px]`}>
				<thead className={tableStyles.head}>
					<tr className={tableStyles.headRow}>
						<th className={tableStyles.th}>Producto</th>
						<th className={tableStyles.th}>SKU</th>
						<th className={`${tableStyles.th} text-right`}>Existencia</th>
						<th className={`${tableStyles.th} text-right`}>Costo</th>
						<th className={`${tableStyles.th} text-right`}>Precio</th>
						<th className={`${tableStyles.th} text-right`}>Venta potencial</th>
						<th className={`${tableStyles.th} text-right`}>
							Ganancia esperada
						</th>
						<th className={`${tableStyles.th} text-right`}>Acciones</th>
					</tr>
				</thead>
				<tbody>
					{rows.map((row) => {
						const { product } = row;

						return (
							<tr key={product.id} className={tableStyles.row}>
								<td className={tableStyles.td}>
									<div className="flex items-center gap-3">
										<span
											aria-hidden="true"
											className="grid size-8 shrink-0 place-items-center rounded-full border border-border bg-[#2A78D6]/10 text-[#2A78D6]"
										>
											<Package className="size-4" />
										</span>
										<span className="min-w-0">
											<span className="block max-w-56 truncate font-semibold text-foreground">
												{product.name}
											</span>
											<span className="block text-[11px] text-muted-foreground">
												{row.projectName ?? "Sin proyecto"} · {product.unit}
											</span>
										</span>
									</div>
								</td>
								<td className={`${tableStyles.td} font-mono text-[11px] text-muted-foreground`}>
									{product.sku ?? "—"}
								</td>
								<td className={`${tableStyles.td} ${tableStyles.amount}`}>
									<span className="font-semibold text-foreground">
										{product.stock}
									</span>
									{row.isLowStock && (
										<span className="ml-2 inline-flex">
											<Badge tone="red">bajo</Badge>
										</span>
									)}
								</td>
								<td className={`${tableStyles.td} ${tableStyles.amount}`}>
									<span className="block text-foreground">
										{formatAmount(product.cost)}
									</span>
									{row.isCostMissing && (
										<span className="mt-1 inline-flex">
											<Badge tone="amber">sin costo</Badge>
										</span>
									)}
								</td>
								<td className={`${tableStyles.td} ${tableStyles.amount} text-foreground`}>
									{formatAmount(product.price)}
								</td>
								<td className={`${tableStyles.td} ${tableStyles.amount} text-foreground`}>
									{formatAmount(row.potentialSale)}
								</td>
								<td
									className={`${tableStyles.td} ${tableStyles.amount} ${toneStyles.positive}`}
								>
									{formatAmount(row.expectedProfit)}
								</td>
								<td className={`${tableStyles.td} text-right`}>
									<div className="flex justify-end gap-1">
										<button
											type="button"
											onClick={() => onMovement(product, "Entrada")}
											aria-label={`Registrar entrada de ${product.name}`}
											title="Registrar entrada"
											className={iconButtonStyles}
										>
											<ArrowUp aria-hidden="true" className="size-4" />
										</button>
										<button
											type="button"
											onClick={() => onMovement(product, "Salida")}
											disabled={product.stock <= 0}
											aria-label={`Registrar salida de ${product.name}`}
											title="Registrar salida"
											className={`${iconButtonStyles} disabled:pointer-events-none disabled:opacity-40`}
										>
											<ArrowDown aria-hidden="true" className="size-4" />
										</button>
										<button
											type="button"
											onClick={() => onEdit(product)}
											aria-label={`Editar ${product.name}`}
											title="Editar"
											className={iconButtonStyles}
										>
											<Pencil aria-hidden="true" className="size-4" />
										</button>
										<button
											type="button"
											onClick={() => onDelete(product)}
											aria-label={`Eliminar ${product.name}`}
											title="Eliminar"
											className={`${iconButtonStyles} hover:text-red-600 dark:hover:text-red-400`}
										>
											<Trash2 aria-hidden="true" className="size-4" />
										</button>
									</div>
								</td>
							</tr>
						);
					})}
				</tbody>
			</table>
		</div>
	);
}
