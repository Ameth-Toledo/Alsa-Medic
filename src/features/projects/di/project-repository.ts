import { httpClient } from "../../../core/http/di/http-client";
import { HttpProjectRepository } from "../data/repositories/http-project-repository";
import type { ProjectRepository } from "../domain/repositories/project-repository";

export const projectRepository: ProjectRepository = new HttpProjectRepository(httpClient);
