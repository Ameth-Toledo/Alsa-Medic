import { isSameName } from "../../../core/lib/text";

/** Única regla que relaciona una venta con un proyecto: el nombre normalizado. */
export function isProjectSale(projectName: string, saleProjectName: string | undefined) {
	return isSameName(saleProjectName, projectName);
}
