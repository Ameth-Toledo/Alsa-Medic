import { localStorageProjectRepository } from "../data/repositories/local-storage-project-repository";
import type { ProjectRepository } from "../domain/repositories/project-repository";

export const projectRepository: ProjectRepository = localStorageProjectRepository;
