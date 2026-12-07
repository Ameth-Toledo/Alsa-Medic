import { isSameEntity } from "../../../core/lib/is-same-entity";
import type { Project } from "./models/project";
import type { ProjectSale } from "./models/project-sale";

/** Una venta es del proyecto por su id o, si solo trae nombre, por el nombre normalizado. */
export function isProjectSale(
	project: Pick<Project, "id" | "name">,
	sale: Pick<ProjectSale, "projectId" | "projectName">,
) {
	return isSameEntity(project, { id: sale.projectId, name: sale.projectName });
}
