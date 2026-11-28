import { Pencil, Trash2 } from "lucide-react";
import { formatDate } from "../../../../core/lib/format-date";
import { formatSignedMoney } from "../../../../core/lib/format-money";
import Badge from "../../../../shared/components/kit/badge";
import {
	iconButtonStyles,
	tableStyles,
	toneStyles,
} from "../../../../shared/components/kit/styles";
import type { Project } from "../../../projects/domain/models/project";
import type { Transaction } from "../../domain/models/transaction";
import { formatTransactionCode } from "../../domain/transaction-rules";

interface TransactionsTableProps {
	transactions: Transaction[];
	projects: Project[];
	onEdit: (transaction: Transaction) => void;
	onDelete: (transaction: Transaction) => void;
}

export default function TransactionsTable({
	transactions,
	projects,
	onEdit,
	onDelete,
}: TransactionsTableProps) {
	return (
		<div className="overflow-x-auto">
			<table className={`${tableStyles.table} min-w-[1060px]`}>
				<thead className={tableStyles.head}>
					<tr className={tableStyles.headRow}>
						<th className={tableStyles.th}>Fecha</th>
						<th className={tableStyles.th}>Folio</th>
						<th className={tableStyles.th}>Tipo</th>
						<th className={tableStyles.th}>Concepto</th>
						<th className={tableStyles.th}>Categoría</th>
						<th className={tableStyles.th}>Proyecto</th>
						<th className={`${tableStyles.th} text-right`}>Monto</th>
						<th className={`${tableStyles.th} text-right`}>Acciones</th>
					</tr>
				</thead>
				<tbody>
					{transactions.map((item) => {
						const isIncome = item.type === "Ingreso";
						const code = formatTransactionCode(item.number);

						return (
							<tr key={item.id} className={tableStyles.row}>
								<td className={`${tableStyles.td} text-muted-foreground`}>
									{formatDate(item.date)}
								</td>
								<td className={`${tableStyles.td} text-muted-foreground`}>{code}</td>
								<td className={tableStyles.td}>
									<Badge tone={isIncome ? "green" : "red"}>
										{isIncome ? "↑ Ingreso" : "↓ Egreso"}
									</Badge>
								</td>
								<td className="min-w-52 max-w-72 break-words px-3 py-2.5 align-middle font-semibold text-foreground">
									{item.concept}
									{item.automatic && (
										<span className="ml-2 rounded border border-border px-1 text-[10px] font-normal text-muted-foreground">
											auto
										</span>
									)}
								</td>
								<td className={tableStyles.td}>
									<Badge>{item.category}</Badge>
								</td>
								<td className={`${tableStyles.td} text-foreground`}>
									{projects.find((project) => project.id === item.projectId)?.name ??
										"—"}
								</td>
								<td
									className={`${tableStyles.td} ${tableStyles.amount} font-semibold ${isIncome ? toneStyles.positive : toneStyles.negative}`}
								>
									{formatSignedMoney(isIncome ? item.amount : -item.amount)}
								</td>
								<td className={`${tableStyles.td} text-right`}>
									{item.automatic ? (
										<span className="text-muted-foreground">automático</span>
									) : (
										<>
											<button
												type="button"
												onClick={() => onEdit(item)}
												aria-label={`Editar ${code}`}
												title="Editar"
												className={iconButtonStyles}
											>
												<Pencil aria-hidden="true" className="size-4" />
											</button>
											<button
												type="button"
												onClick={() => onDelete(item)}
												aria-label={`Eliminar ${code}`}
												title="Eliminar"
												className={iconButtonStyles}
											>
												<Trash2 aria-hidden="true" className="size-4" />
											</button>
										</>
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
