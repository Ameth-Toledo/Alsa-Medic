import { saleRepository } from "../../sales/di/sale-repository";
import { GetProjectsUseCase } from "../domain/use-cases/get-projects";
import { SaveProjectUseCase } from "../domain/use-cases/save-project";
import { projectRepository } from "./project-repository";

export const getProjectsUseCase = new GetProjectsUseCase(projectRepository);
export const saveProjectUseCase = new SaveProjectUseCase(
	projectRepository,
	saleRepository,
);
