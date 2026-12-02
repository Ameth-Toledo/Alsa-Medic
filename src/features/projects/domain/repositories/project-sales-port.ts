import type { ProjectSale } from "../models/project-sale";

/** Puerto hacia las ventas; Proyectos no conoce el módulo que las guarda. */
export interface ProjectSalesPort {
	getSales(): ProjectSale[];
	renameProjectSales(currentName: string, nextName: string): void;
	/** Las ventas se conservan, ya sin proyecto. */
	clearProjectSales(projectName: string): void;
}
