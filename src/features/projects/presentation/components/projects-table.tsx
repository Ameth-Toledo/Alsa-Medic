import { Pencil } from "lucide-react";
import { formatMoney } from "../../../../core/lib/format-money";
import { getInitials } from "../../../../core/lib/text";
import {
	iconButtonStyles,
	tableStyles,
	toneStyles,
} from "../../../../shared/components/kit/styles";
import type { Sale } from "../../../sales/domain/models/sale";
import type { Project } from "../../domain/models/project";
import {
	formatProjectCode,
	getProjectSales,
	getSalesTotals,
} from "../../domain/project-rules";
import { getProjectHref } from "../project-links";
import { ProjectKindBadge, ProjectStatusBadge } from "./project-badges";

interface ProjectsTableProps {
	projects: Project[];
	sales: Sale[];
	onEdit: (project: Project) => void;
}

export default function ProjectsTable({
	projects,
	sales,
	onEdit,
}: ProjectsTableProps) {
	return (
		<div className="overflow-x-auto">
			<table className={`${tableStyles.table} min-w-[940px]`}>
				<thead className={tableStyles.head}>
					<tr className={tableStyles.headRow}>
						<th className={tableStyles.th}>Proyecto</th>
						<th className={tableStyles.th}>Tipo</th>
						<th className={tableStyles.th}>Cliente</th>
						<th className={tableStyles.th}>Estado</th>
						<th className={`${tableStyles.th} text-right`}>Facturado</th>
						<th className={`${tableStyles.th} text-right`}>Por cobrar</th>
						<th className={`${tableStyles.th} text-right`}>Acciones</th>
					</tr>
				</thead>
				<tbody>
					{projects.map((project) => {
						const projectSales = getProjectSales(project, sales);
						const totals = getSalesTotals(projectSales);

						return (
							<tr key={project.id} className={tableStyles.clickableRow}>
								<td className={tableStyles.td}>
									<div className="flex items-center gap-3">
										<span
											aria-hidden="true"
											className="grid size-8 shrink-0 place-items-center rounded-full border border-border bg-muted text-[11px] font-semibold text-foreground"
										>
											{getInitials(project.name)}
										</span>
										<span>
											<a
												href={getProjectHref(project.id)}
												className={`block ${tableStyles.stretchedLink}`}
											>
												{project.name}
											</a>
											<span className="block text-[11px] text-muted-foreground">
												{formatProjectCode(project.number)} ·{" "}
												{projectSales.length} venta(s)
											</span>
										</span>
									</div>
								</td>
								<td className={tableStyles.td}>
									<ProjectKindBadge kind={project.kind} />
								</td>
								<td className={`${tableStyles.td} text-foreground`}>
									{project.client ?? "—"}
								</td>
								<td className={tableStyles.td}>
									<ProjectStatusBadge status={project.status} />
								</td>
								<td className={`${tableStyles.td} ${tableStyles.amount} text-foreground`}>
									{formatMoney(totals.billed)}
								</td>
								<td
									className={`${tableStyles.td} ${tableStyles.amount} ${totals.due > 0 ? `font-semibold ${toneStyles.negative}` : toneStyles.muted}`}
								>
									{formatMoney(totals.due)}
								</td>
								<td className={`${tableStyles.td} text-right`}>
									<button
										type="button"
										onClick={() => onEdit(project)}
										aria-label={`Editar ${project.name}`}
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
