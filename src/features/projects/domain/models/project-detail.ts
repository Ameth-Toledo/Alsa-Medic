import type { Project } from "./project";
import type { ProjectDetailFigures } from "./project-detail-figures";
import type { ProjectMovement } from "./project-movement";
import type { ProjectSale } from "./project-sale";

export interface ProjectDetail {
	project: Project;
	/** Todos los proyectos, para validar nombres al editar. */
	projects: Project[];
	sales: ProjectSale[];
	movements: ProjectMovement[];
	figures: ProjectDetailFigures;
}
