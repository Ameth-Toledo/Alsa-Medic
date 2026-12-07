import type { Project } from "./project";
import type { ProjectClientOption } from "./project-client-option";
import type { ProjectFigures } from "./project-figures";
import type { ProjectsSummary } from "./projects-summary";

export interface ProjectsOverview {
	projects: Project[];
	/** Cifras de ventas por id de proyecto. */
	figures: Record<string, ProjectFigures>;
	summary: ProjectsSummary;
	/** Clientes que se pueden elegir como cliente principal. */
	clients: ProjectClientOption[];
}
