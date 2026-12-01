import type { Project } from "../../domain/models/project";
import type { ProjectFigures } from "../../domain/models/project-figures";

/** Fila ya calculada que la tabla solo tiene que pintar. */
export interface ProjectRow extends ProjectFigures {
	project: Project;
	code: string;
	initials: string;
}
