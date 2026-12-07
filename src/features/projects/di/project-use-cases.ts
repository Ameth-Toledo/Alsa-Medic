import { DeleteProjectUseCase } from "../domain/use-cases/delete-project";
import { GetProjectDetailUseCase } from "../domain/use-cases/get-project-detail";
import { GetProjectOptionsUseCase } from "../domain/use-cases/get-project-options";
import { GetProjectsOverviewUseCase } from "../domain/use-cases/get-projects-overview";
import { SaveProjectUseCase } from "../domain/use-cases/save-project";
import { projectClientsPort } from "./project-clients-port";
import { projectLedgerPort } from "./project-ledger-port";
import { projectRepository } from "./project-repository";
import { projectSalesPort } from "./project-sales-port";

export const getProjectsOverviewUseCase = new GetProjectsOverviewUseCase(
	projectRepository,
	projectSalesPort,
	projectClientsPort,
);
export const getProjectDetailUseCase = new GetProjectDetailUseCase(
	projectRepository,
	projectSalesPort,
	projectLedgerPort,
	projectClientsPort,
);
export const deleteProjectUseCase = new DeleteProjectUseCase(projectRepository);
export const saveProjectUseCase = new SaveProjectUseCase(projectRepository);
export const getProjectOptionsUseCase = new GetProjectOptionsUseCase(projectRepository);
