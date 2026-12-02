import { Pencil } from "lucide-react";
import { formatAmount } from "../../../../core/lib/format-amount";
import {
	iconButtonStyles,
	tableStyles,
	toneStyles,
} from "../../../../shared/components/kit/styles";
import { getSupplierHref } from "../supplier-links";
import type { SuppliersTableProps } from "../models/suppliers-table-props";

const avatarColors = [
	"42,120,214",
	"5,150,105",
	"14,116,144",
	"217,119,6",
	"100,116,139",
	"8,145,178",
];

export default function SuppliersTable({ rows, onEdit }: SuppliersTableProps) {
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
					{rows.map((row) => {
						const { supplier } = row;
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
											{row.initials}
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
									{formatAmount(row.invested)}
								</td>
								<td
									className={`${tableStyles.td} ${tableStyles.amount} ${row.paid > 0 ? toneStyles.positive : toneStyles.muted}`}
								>
									{formatAmount(row.paid)}
								</td>
								<td
									className={`${tableStyles.td} ${tableStyles.amount} ${row.balance > 0 ? `font-semibold ${toneStyles.negative}` : toneStyles.muted}`}
								>
									{row.balance < 0
										? `A favor ${formatAmount(-row.balance)}`
										: formatAmount(row.balance)}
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
