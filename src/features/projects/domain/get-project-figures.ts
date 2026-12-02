import { roundMoney } from "../../../core/lib/round-money";
import { isProjectSale } from "./is-project-sale";
import type { Project } from "./models/project";
import type { ProjectFigures } from "./models/project-figures";
import type { ProjectSale } from "./models/project-sale";

export function getProjectFigures(project: Project, sales: ProjectSale[]): ProjectFigures {
	const own = sales.filter((sale) => isProjectSale(project.name, sale.projectName));

	return {
		saleCount: own.length,
		billed: roundMoney(own.reduce((total, sale) => total + sale.total, 0)),
		due: roundMoney(own.reduce((total, sale) => total + sale.balance, 0)),
	};
}
