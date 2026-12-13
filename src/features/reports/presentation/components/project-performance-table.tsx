import { ChartNoAxesCombined } from "lucide-react";
import { formatResult } from "../../../../core/lib/format-result";
import { formatAmount } from "../../../../core/lib/format-amount";
import Badge from "../../../../shared/components/kit/badge";
import { tableStyles, toneStyles } from "../../../../shared/components/kit/styles";
import type { ProjectPerformanceTableProps } from "../models/project-performance-table-props";

export default function ProjectPerformanceTable({
	rows,
}: ProjectPerformanceTableProps) {
	return (
		<section
			aria-labelledby="project-performance-title"
			className="overflow-hidden rounded-xl border border-border bg-background break-inside-avoid"
		>
			<div className="border-b border-border p-5">
				<h2
					id="project-performance-title"
					className="text-sm font-semibold text-foreground"
				>
					Desempeño por proyecto
				</h2>
				<p className="mt-1 text-xs text-muted-foreground">
					Facturación, cobranza y rentabilidad de cada proyecto
				</p>
			</div>

			{rows.length === 0 ? (
				<div className="flex flex-col items-center gap-3 px-4 py-12 text-center">
					<ChartNoAxesCombined
						aria-hidden="true"
						className="size-7 text-muted-foreground"
					/>
					<p className="text-sm font-medium text-foreground">
						Aún no hay proyectos
					</p>
				</div>
			) : (
				<div className="overflow-x-auto">
					<table className={`${tableStyles.table} report-table min-w-[860px] print:min-w-0`}>
						<thead className={tableStyles.head}>
							<tr className={tableStyles.headRow}>
								<th className={tableStyles.th}>Proyecto</th>
								<th className={tableStyles.th}>Tipo</th>
								<th className={`${tableStyles.th} text-right`}>Facturado</th>
								<th className={`${tableStyles.th} text-right`}>Cobrado</th>
								<th className={`${tableStyles.th} text-right`}>Egresos</th>
								<th className={`${tableStyles.th} text-right`}>Utilidad</th>
							</tr>
						</thead>
						<tbody>
							{rows.map((row) => {
								const href = `/proyectos/detalle?id=${encodeURIComponent(row.projectId)}`;

								return (
									<tr
										key={row.projectId}
										onClick={() => {
											window.location.href = href;
										}}
										className={`${tableStyles.row} cursor-pointer transition-colors hover:bg-muted/40`}
									>
										<td className={tableStyles.td}>
											<a
												href={href}
												onClick={(event) => event.stopPropagation()}
												className="font-semibold text-foreground hover:underline"
											>
												{row.name}
											</a>
											<span className="block text-[11px] text-muted-foreground">
												Proyecto {String(row.number).padStart(2, "0")}
											</span>
										</td>
										<td className={tableStyles.td}>
											<Badge tone={row.kind === "Productos" ? "blue" : "violet"}>
												{row.kind === "Productos" ? "Producto" : "Servicio"}
											</Badge>
										</td>
										<td className={`${tableStyles.td} ${tableStyles.amount} text-foreground`}>
											{formatAmount(row.billed)}
										</td>
										<td className={`${tableStyles.td} ${tableStyles.amount} text-foreground`}>
											{formatAmount(row.collected)}
										</td>
										<td className={`${tableStyles.td} ${tableStyles.amount} ${row.expenses > 0 ? toneStyles.negative : toneStyles.muted}`}>
											{formatAmount(row.expenses)}
										</td>
										<td
											className={`${tableStyles.td} ${tableStyles.amount} font-semibold ${
												row.profit >= 0 ? toneStyles.positive : toneStyles.negative
											}`}
										>
											{formatResult(row.profit, "de pérdida")}
										</td>
									</tr>
								);
							})}
						</tbody>
					</table>
				</div>
			)}
		</section>
	);
}
