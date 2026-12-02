import { isSameName } from "../../../core/lib/text";
import type { SaleProject } from "./models/sale-project";

/** Busca el proyecto por id o, si llega un nombre, por nombre normalizado. */
export function findSaleProject(projects: SaleProject[], idOrName: string | undefined) {
	if (!idOrName) return undefined;

	return projects.find(
		(project) => project.id === idOrName || isSameName(project.name, idOrName),
	);
}
