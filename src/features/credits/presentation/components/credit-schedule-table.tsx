import { formatAmount } from "../../../../core/lib/format-amount";
import { formatDate } from "../../../../core/lib/format-date";
import { roundMoney } from "../../../../core/lib/round-money";
import Badge from "../../../../shared/components/kit/badge";
import { tableStyles } from "../../../../shared/components/kit/styles";
import type { CreditInstallmentRow } from "../../domain/models/credit-installment-row";
import type { CreditInstallmentState } from "../../domain/models/credit-installment-state";

const badgeTone: Record<CreditInstallmentState, "green" | "red" | "gray"> = {
	Pagada: "green",
	Vencida: "red",
	Pendiente: "gray",
};

const sum = (rows: CreditInstallmentRow[], pick: (row: CreditInstallmentRow) => number) =>
	roundMoney(rows.reduce((total, row) => total + pick(row), 0));

/** Tabla de amortización: cuota, interés, capital y saldo de cada mes, con su estado. */
export default function CreditScheduleTable({ rows }: { rows: CreditInstallmentRow[] }) {
	const next = rows.find((row) => row.state !== "Pagada");

	return (
		<div className="max-h-[32rem] overflow-auto" tabIndex={0} role="region" aria-label="Tabla de amortización">
			<table className={`${tableStyles.table} min-w-[640px]`}>
				<caption className="sr-only">Tabla de amortización</caption>
				<thead className={`${tableStyles.head} sticky top-0 z-10 bg-background`}>
					<tr className={tableStyles.headRow}>
						<th scope="col" className={tableStyles.th}>
							<abbr title="Número de cuota" className="no-underline">N.º</abbr>
						</th>
						<th scope="col" className={tableStyles.th}>Fecha de pago</th>
						<th scope="col" className={`${tableStyles.th} text-right`}>Cuota</th>
						<th scope="col" className={`${tableStyles.th} text-right`}>Interés</th>
						<th scope="col" className={`${tableStyles.th} text-right`}>Capital</th>
						<th scope="col" className={`${tableStyles.th} text-right`}>Saldo</th>
						<th scope="col" className={tableStyles.th}>Estado</th>
					</tr>
				</thead>
				<tbody>
					{rows.map((row) => (
						<tr
							key={row.number}
							aria-current={row === next ? "step" : undefined}
							className={`${tableStyles.row} ${row.state === "Vencida" ? "bg-red-500/5" : row === next ? "bg-muted/50" : ""}`}
						>
							<td className={`${tableStyles.td} text-muted-foreground`}>{row.number}</td>
							<td className={tableStyles.td}>{formatDate(row.dueDate)}</td>
							<td className={`${tableStyles.td} ${tableStyles.amount} font-medium text-foreground`}>{formatAmount(row.amount)}</td>
							<td className={`${tableStyles.td} ${tableStyles.amount}`}>{formatAmount(row.interest)}</td>
							<td className={`${tableStyles.td} ${tableStyles.amount}`}>{formatAmount(row.principal)}</td>
							<td className={`${tableStyles.td} ${tableStyles.amount}`}>{formatAmount(row.balance)}</td>
							<td className={tableStyles.td}>
								<Badge tone={badgeTone[row.state]}>{row === next && row.state === "Pendiente" ? "Siguiente" : row.state}</Badge>
							</td>
						</tr>
					))}
				</tbody>
				<tfoot>
					<tr className="border-t border-border font-semibold text-foreground">
						<th scope="row" colSpan={2} className={`${tableStyles.th} text-left`}>Totales</th>
						<td className={`${tableStyles.td} ${tableStyles.amount}`}>{formatAmount(sum(rows, (row) => row.amount))}</td>
						<td className={`${tableStyles.td} ${tableStyles.amount}`}>{formatAmount(sum(rows, (row) => row.interest))}</td>
						<td className={`${tableStyles.td} ${tableStyles.amount}`}>{formatAmount(sum(rows, (row) => row.principal))}</td>
						<td colSpan={2} />
					</tr>
				</tfoot>
			</table>
		</div>
	);
}
