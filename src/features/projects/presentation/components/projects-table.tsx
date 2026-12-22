import { Pencil } from "lucide-react";
import { formatAmount } from "../../../../core/lib/format-amount";
import BlobatarAvatar from "../../../../shared/components/kit/blobatar-avatar";
import {
	iconButtonStyles,
	tableStyles,
	toneStyles,
} from "../../../../shared/components/kit/styles";
import type { ProjectsTableProps } from "../models/projects-table-props";
import { getProjectHref } from "../project-links";
import { ProjectKindBadge, ProjectStatusBadge } from "./project-badges";

export default function ProjectsTable({ rows, onEdit }: ProjectsTableProps) {
	return (
		<div className={tableStyles.scroll} tabIndex={0} role="region" aria-label="Proyectos">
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
					{rows.map((row) => {
						const { project } = row;

						return (
							<tr key={project.id} className={tableStyles.clickableRow}>
								<td className={tableStyles.td}>
									<div className="flex items-center gap-3">
										<BlobatarAvatar name={project.name} size={32} />
										<span>
											<a
												href={getProjectHref(project.id)}
												className={`block ${tableStyles.stretchedLink}`}
											>
												{project.name}
											</a>
											<span className="block text-[11px] text-muted-foreground">
												{row.code} · {row.saleCount} venta(s)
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
									{formatAmount(row.billed)}
								</td>
								<td
									className={`${tableStyles.td} ${tableStyles.amount} ${row.due > 0 ? `font-semibold ${toneStyles.negative}` : toneStyles.muted}`}
								>
									{formatAmount(row.due)}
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
