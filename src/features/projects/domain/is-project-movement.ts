import { isSameName } from "../../../core/lib/text";
import type { Project } from "./models/project";
import type { ProjectMovement } from "./models/project-movement";

/** Un movimiento es del proyecto por su id o, si solo trae nombre, por el nombre normalizado. */
export function isProjectMovement(
	project: Pick<Project, "id" | "name">,
	movement: Pick<ProjectMovement, "projectId" | "projectName">,
) {
	return movement.projectId
		? movement.projectId === project.id
		: Boolean(movement.projectName) && isSameName(movement.projectName, project.name);
}
