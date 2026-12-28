import { Trash2 } from "lucide-react";
import { formatDate } from "../../../../core/lib/format-date";
import { formatAmount } from "../../../../core/lib/format-amount";
import Badge from "../../../../shared/components/kit/badge";
import {
	iconButtonStyles,
	tableStyles,
	toneStyles,
} from "../../../../shared/components/kit/styles";
import type { SupplierMovementsTableProps } from "../models/supplier-movements-table-props";
import { getPurchaseTotal } from "../../domain/get-purchase-total";

export default function SupplierMovementsTable({
	movements,
	onDelete,
}: SupplierMovementsTableProps) {
	return (
		<div className={tableStyles.scroll} tabIndex={0} role="region" aria-label="Movimientos del proveedor">
			<table className={`${tableStyles.table} min-w-[640px]`}>
				<thead className={tableStyles.head}>
					<tr className={tableStyles.headRow}>
						<th className={tableStyles.th}>Fecha</th>
						<th className={tableStyles.th}>Tipo</th>
						<th className={tableStyles.th}>Detalle</th>
						<th className={`${tableStyles.th} text-right`}>Monto</th>
						<th className={`${tableStyles.th} text-right`}>Eliminar</th>
					</tr>
				</thead>
				<tbody>
					{movements.map((movement) => {
						const isPurchase = movement.kind === "purchase";
						const detail = isPurchase ? movement.record.concept : "Pago a proveedor";
						const note = isPurchase
							? `Subtotal ${formatAmount(movement.record.subtotal)} · Envío ${formatAmount(movement.record.shipping)} · IVA ${formatAmount(movement.record.tax)}`
							: `${movement.record.method} · ${movement.record.reference ?? "sin referencia"}`;

						return (
							<tr key={movement.record.id} className={tableStyles.row}>
								<td className={`${tableStyles.td} text-muted-foreground`}>
									{formatDate(movement.record.date)}
								</td>
								<td className={tableStyles.td}>
									<Badge tone={isPurchase ? "blue" : "orange"}>
										{isPurchase ? "Compra" : "Pago"}
									</Badge>
								</td>
								<td className="min-w-56 max-w-80 break-words px-3 py-3 align-middle text-foreground">
									{detail}
									<span className="block text-[11px] text-muted-foreground">
										{note}
									</span>
								</td>
								<td
									className={`${tableStyles.td} ${tableStyles.amount} font-semibold ${isPurchase ? toneStyles.neutral : toneStyles.expense}`}
								>
									{movement.kind === "purchase"
										? `+${formatAmount(getPurchaseTotal(movement.record))}`
										: formatAmount(movement.record.amount)}
								</td>
								<td className={`${tableStyles.td} text-right`}>
									<button
										type="button"
										onClick={() => onDelete(movement)}
										aria-label={`Eliminar ${isPurchase ? "compra" : "pago"} del ${formatDate(movement.record.date)}`}
										title="Eliminar"
										className={iconButtonStyles}
									>
										<Trash2 aria-hidden="true" className="size-4" />
									</button>
								</td>
							</tr>
						);
					})}
				</tbody>
			</table>
		</div>
	);
}
