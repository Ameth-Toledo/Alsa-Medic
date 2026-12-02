import type { ProjectMovement } from "../models/project-movement";

/** Puerto hacia el libro de movimientos; Proyectos no conoce el módulo que lo guarda. */
export interface ProjectLedgerPort {
	getMovements(): ProjectMovement[];
	/** Los movimientos se conservan, ya sin proyecto. */
	unlinkProject(projectId: string, projectName: string): void;
}
