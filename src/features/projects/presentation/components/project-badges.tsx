import Badge from "../../../../shared/components/kit/badge";
import type { BadgeTone } from "../../../../shared/components/kit/badge-tone";
import type { ProjectKind } from "../../domain/models/project-kind";
import type { ProjectStatus } from "../../domain/models/project-status";

const statusTones: Record<ProjectStatus, BadgeTone> = {
	Activo: "green",
	Pausado: "amber",
	Completado: "blue",
	Cancelado: "red",
};

export function ProjectKindBadge({ kind }: { kind: ProjectKind }) {
	return (
		<Badge tone={kind === "Productos" ? "blue" : "violet"}>
			{kind === "Productos" ? "Producto" : "Servicio"}
		</Badge>
	);
}

export function ProjectStatusBadge({ status }: { status: ProjectStatus }) {
	return <Badge tone={statusTones[status]}>{status}</Badge>;
}
