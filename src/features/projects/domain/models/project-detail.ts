import type { Project } from "./project";
import type { ProjectClientOption } from "./project-client-option";
import type { ProjectDetailFigures } from "./project-detail-figures";
import type { ProjectMovement } from "./project-movement";
import type { ProjectSale } from "./project-sale";

export interface ProjectDetail {
	project: Project;
	/** Todos los proyectos, para validar nombres al editar. */
	projects: Project[];
	/** Clientes que se pueden elegir como cliente principal. */
	clients: ProjectClientOption[];
	sales: ProjectSale[];
	movements: ProjectMovement[];
	figures: ProjectDetailFigures;
}
