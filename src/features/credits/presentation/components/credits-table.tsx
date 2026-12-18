import { CircleDollarSign, Trash2 } from "lucide-react";
import { formatAmount } from "../../../../core/lib/format-amount";
import { getCreditHref } from "../../../../core/lib/routes";
import Badge from "../../../../shared/components/kit/badge";
import {
	iconButtonStyles,
	tableStyles,
	toneStyles,
} from "../../../../shared/components/kit/styles";
import type { CreditsTableProps } from "../models/credits-table-props";

export default function CreditsTable({
	rows,
	onPayment,
	onDelete,
}: CreditsTableProps) {
	return (
		<div className={tableStyles.scroll} tabIndex={0} role="region" aria-label="Créditos">
			<table className={`${tableStyles.table} min-w-[1180px]`}>
				<caption className="sr-only">Créditos</caption>
				<thead className={tableStyles.head}>
					<tr className={tableStyles.headRow}>
						<th className={tableStyles.th}>Folio</th>
						<th className={tableStyles.th}>Acreedor</th>
						<th className={`${tableStyles.th} text-right`}>Monto</th>
						<th className={tableStyles.th}>Tasa</th>
						<th className={tableStyles.th}>Plazo</th>
						<th className={`${tableStyles.th} text-right`}>Cuota</th>
						<th className={`${tableStyles.th} text-right`}>Pagado</th>
						<th className={`${tableStyles.th} text-right`}>Saldo</th>
						<th className={`${tableStyles.th} text-right`}>Acciones</th>
					</tr>
				</thead>
				<tbody>
					{rows.map((row) => {
						const { credit, figures } = row;

						return (
							<tr key={credit.id} className={tableStyles.clickableRow}>
								<td className={tableStyles.td}>
									<a href={getCreditHref(credit.id)} className={tableStyles.stretchedLink}>
										{credit.folio}
									</a>
									{figures.isSettled && (
										<span className="mt-1 inline-flex">
											<Badge tone="green">Liquidado</Badge>
										</span>
									)}
								</td>
								<td className={tableStyles.td}>
									<span className="block max-w-56 truncate text-foreground">
										{credit.creditor}
									</span>
								</td>
								<td className={`${tableStyles.td} ${tableStyles.amount} text-foreground`}>
									{formatAmount(credit.amount)}
								</td>
								<td className={tableStyles.td}>
									{row.isFixed ? (
										<Badge tone="gray">fijo</Badge>
									) : (
										<span className="text-foreground">{row.rateLabel}</span>
									)}
								</td>
								<td className={`${tableStyles.td} text-muted-foreground`}>
									{row.termLabel}
								</td>
								<td className={`${tableStyles.td} ${tableStyles.amount} text-foreground`}>
									{formatAmount(credit.installment)}
								</td>
								<td
									className={`${tableStyles.td} ${tableStyles.amount} ${figures.paid > 0 ? toneStyles.positive : toneStyles.muted}`}
								>
									{formatAmount(figures.paid)}
								</td>
								<td
									className={`${tableStyles.td} ${tableStyles.amount} font-semibold ${figures.balance > 0 ? "text-foreground" : toneStyles.muted}`}
								>
									{formatAmount(figures.balance)}
								</td>
								<td className={`${tableStyles.td} text-right`}>
									<div className="flex justify-end gap-1">
										<button
											type="button"
											onClick={() => onPayment(credit)}
											disabled={figures.isSettled}
											aria-label={`Registrar pago de ${credit.folio}`}
											title={
												figures.isSettled
													? "Crédito liquidado"
													: "Registrar pago"
											}
											className={`${iconButtonStyles} disabled:pointer-events-none disabled:opacity-40`}
										>
											<CircleDollarSign aria-hidden="true" className="size-4" />
										</button>
										<button
											type="button"
											onClick={() => onDelete(credit)}
											aria-label={`Eliminar ${credit.folio}`}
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
