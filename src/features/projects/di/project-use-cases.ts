import { GetProjectOptionsUseCase } from "../domain/use-cases/get-project-options";
import { GetProjectsOverviewUseCase } from "../domain/use-cases/get-projects-overview";
import { SaveProjectUseCase } from "../domain/use-cases/save-project";
import { projectRepository } from "./project-repository";
import { projectSalesPort } from "./project-sales-port";

export const getProjectsOverviewUseCase = new GetProjectsOverviewUseCase(
	projectRepository,
	projectSalesPort,
);
export const saveProjectUseCase = new SaveProjectUseCase(
	projectRepository,
	projectSalesPort,
);
export const getProjectOptionsUseCase = new GetProjectOptionsUseCase(projectRepository);
