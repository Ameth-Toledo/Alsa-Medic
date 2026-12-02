import { roundMoney } from "../../../core/lib/round-money";
import type { Project } from "./models/project";
import type { ProjectFigures } from "./models/project-figures";
import type { ProjectKind } from "./models/project-kind";
import type { ProjectKindSummary } from "./models/project-kind-summary";
import type { ProjectsSummary } from "./models/projects-summary";

export function getProjectsSummary(
	projects: Project[],
	figures: Record<string, ProjectFigures>,
): ProjectsSummary {
	const summarize = (kind: ProjectKind): ProjectKindSummary => {
		const own = projects.filter((project) => project.kind === kind);

		return {
			count: own.length,
			billed: roundMoney(
				own.reduce((total, project) => total + figures[project.id].billed, 0),
			),
		};
	};

	return {
		total: projects.length,
		active: projects.filter((project) => project.status === "Activo").length,
		byKind: { Productos: summarize("Productos"), Servicios: summarize("Servicios") },
	};
}
