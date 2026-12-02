import { DeleteProjectUseCase } from "../domain/use-cases/delete-project";
import { GetProjectDetailUseCase } from "../domain/use-cases/get-project-detail";
import { GetProjectOptionsUseCase } from "../domain/use-cases/get-project-options";
import { GetProjectsOverviewUseCase } from "../domain/use-cases/get-projects-overview";
import { SaveProjectUseCase } from "../domain/use-cases/save-project";
import { projectLedgerPort } from "./project-ledger-port";
import { projectRepository } from "./project-repository";
import { projectSalesPort } from "./project-sales-port";

export const getProjectsOverviewUseCase = new GetProjectsOverviewUseCase(
	projectRepository,
	projectSalesPort,
);
export const getProjectDetailUseCase = new GetProjectDetailUseCase(
	projectRepository,
	projectSalesPort,
	projectLedgerPort,
);
export const deleteProjectUseCase = new DeleteProjectUseCase(
	projectRepository,
	projectSalesPort,
	projectLedgerPort,
);
export const saveProjectUseCase = new SaveProjectUseCase(
	projectRepository,
	projectSalesPort,
);
export const getProjectOptionsUseCase = new GetProjectOptionsUseCase(projectRepository);
