import type { ProjectMovement } from "../models/project-movement";

/** Puerto hacia el libro de movimientos; Proyectos no conoce el módulo que lo guarda. */
export interface ProjectLedgerPort {
	getMovements(projectId: string): Promise<ProjectMovement[]>;
}
