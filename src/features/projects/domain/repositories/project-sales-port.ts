import type { ProjectSale } from "../models/project-sale";

/** Puerto hacia las ventas; Proyectos no conoce el módulo que las guarda. */
export interface ProjectSalesPort {
	getSales(): Promise<ProjectSale[]>;
}
