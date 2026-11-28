import { saleRepository } from "../../sales/di/sale-repository";
import { transactionRepository } from "../../transactions/di/transaction-repository";
import { DeleteProjectUseCase } from "../domain/use-cases/delete-project";
import { GetProjectsUseCase } from "../domain/use-cases/get-projects";
import { SaveProjectUseCase } from "../domain/use-cases/save-project";
import { projectRepository } from "./project-repository";

export const getProjectsUseCase = new GetProjectsUseCase(projectRepository);
export const deleteProjectUseCase = new DeleteProjectUseCase(
	projectRepository,
	saleRepository,
	transactionRepository,
);
export const saveProjectUseCase = new SaveProjectUseCase(
	projectRepository,
	saleRepository,
);
