import Badge from "../../../../shared/components/kit/badge";
import type { BadgeTone } from "../../../../shared/components/kit/badge-tone";
import type { ProjectStatus } from "../../domain/models/project-status";
import type { ProjectKindBadgeProps } from "../models/project-kind-badge-props";
import type { ProjectStatusBadgeProps } from "../models/project-status-badge-props";

const statusTones: Record<ProjectStatus, BadgeTone> = {
	Activo: "green",
	Pausado: "amber",
	Completado: "blue",
	Cancelado: "red",
};

export function ProjectKindBadge({ kind }: ProjectKindBadgeProps) {
	return (
		<Badge tone={kind === "Productos" ? "blue" : "violet"}>
			{kind === "Productos" ? "Producto" : "Servicio"}
		</Badge>
	);
}

export function ProjectStatusBadge({ status }: ProjectStatusBadgeProps) {
	return <Badge tone={statusTones[status]}>{status}</Badge>;
}
