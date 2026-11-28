import { Pencil } from "lucide-react";
import { formatMoney } from "../../../../core/lib/format-money";
import { getInitials } from "../../../../core/lib/text";
import {
	iconButtonStyles,
	tableStyles,
	toneStyles,
} from "../../../../shared/components/kit/styles";
import type { Purchase } from "../../domain/models/purchase";
import type { Supplier } from "../../domain/models/supplier";
import type { SupplierPayment } from "../../domain/models/supplier-payment";
import { getSupplierBalance } from "../../domain/supplier-rules";
import { getSupplierHref } from "../supplier-links";

const avatarColors = [
	"42,120,214",
	"5,150,105",
	"14,116,144",
	"217,119,6",
	"100,116,139",
	"8,145,178",
];

interface SuppliersTableProps {
	suppliers: Supplier[];
	purchases: Purchase[];
	payments: SupplierPayment[];
	onEdit: (supplier: Supplier) => void;
}

export default function SuppliersTable({
	suppliers,
	purchases,
	payments,
	onEdit,
}: SuppliersTableProps) {
	return (
		<div className="overflow-x-auto">
			<table className={`${tableStyles.table} min-w-[900px]`}>
				<thead className={tableStyles.head}>
					<tr className={tableStyles.headRow}>
						<th className={tableStyles.th}>Proveedor</th>
						<th className={tableStyles.th}>Contacto</th>
						<th className={`${tableStyles.th} text-right`}>Invertido</th>
						<th className={`${tableStyles.th} text-right`}>Pagado</th>
						<th className={`${tableStyles.th} text-right`}>Saldo (debemos)</th>
						<th className={`${tableStyles.th} text-right`}>Acciones</th>
					</tr>
				</thead>
				<tbody>
					{suppliers.map((supplier) => {
						const totals = getSupplierBalance(supplier.id, purchases, payments);
						const color = avatarColors[(supplier.number - 1) % avatarColors.length];

						return (
							<tr key={supplier.id} className={tableStyles.clickableRow}>
								<td className={tableStyles.td}>
									<div className="flex items-center gap-3">
										<span
											aria-hidden="true"
											className="grid size-8 shrink-0 place-items-center rounded-full border text-[11px] font-semibold text-foreground"
											style={{
												backgroundColor: `rgba(${color}, 0.18)`,
												borderColor: `rgba(${color}, 0.55)`,
											}}
										>
											{getInitials(supplier.name)}
										</span>
										<span>
											<a
												href={getSupplierHref(supplier.id)}
												className={`block ${tableStyles.stretchedLink}`}
											>
												{supplier.name}
											</a>
											{supplier.email && (
												<span className="block text-[11px] text-muted-foreground">
													{supplier.email}
												</span>
											)}
										</span>
									</div>
								</td>
								<td className={tableStyles.td}>
									<span className="block text-foreground">
										{supplier.phone ?? "—"}
									</span>
									<span className="block text-[11px] text-muted-foreground">
										{supplier.contact ?? "—"}
									</span>
								</td>
								<td className={`${tableStyles.td} ${tableStyles.amount} text-foreground`}>
									{formatMoney(totals.invested)}
								</td>
								<td
									className={`${tableStyles.td} ${tableStyles.amount} ${totals.paid > 0 ? toneStyles.positive : toneStyles.muted}`}
								>
									{formatMoney(totals.paid)}
								</td>
								<td
									className={`${tableStyles.td} ${tableStyles.amount} ${totals.balance > 0 ? `font-semibold ${toneStyles.negative}` : toneStyles.muted}`}
								>
									{formatMoney(totals.balance)}
								</td>
								<td className={`${tableStyles.td} text-right`}>
									<button
										type="button"
										onClick={() => onEdit(supplier)}
										aria-label={`Editar ${supplier.name}`}
										title="Editar"
										className={iconButtonStyles}
									>
										<Pencil aria-hidden="true" className="size-4" />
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
