import { isSameName } from "../../../core/lib/text";
import type { Transaction } from "./models/transaction";

/** Asigna `projectId` a los movimientos que solo traen el nombre del proyecto. */
export function linkProjectsByName(
	transactions: Transaction[],
	projects: { id: string; name: string }[],
): Transaction[] {
	return transactions.map((item) => {
		if (item.projectId || !item.projectName) return item;

		const project = projects.find((candidate) =>
			isSameName(candidate.name, item.projectName),
		);
		return project ? { ...item, projectId: project.id } : item;
	});
}
