import { unwrap, unwrapEmpty } from "../../../../core/http/api-error";
import type { HttpClient } from "../../../../core/http/http-client";
import type { Project } from "../../domain/models/project";
import type { ProjectInput } from "../../domain/models/project-input";
import type { ProjectRepository } from "../../domain/repositories/project-repository";
import type { ProjectApi, ProjectApiInput } from "../models/project-api";

const PATH = "/api/v1/projects";

function toProject(api: ProjectApi): Project {
	return {
		id: api.id,
		number: api.number,
		name: api.name,
		kind: api.kind,
		status: api.status,
		client: api.client ?? undefined,
		clientId: api.client_id ?? undefined,
		incomeGoal: api.income_goal,
		startDate: api.start_date ?? undefined,
		targetDate: api.target_date ?? undefined,
		notes: api.notes ?? undefined,
		createdAt: api.created_at.slice(0, 10),
	};
}

function toBody(input: ProjectInput): ProjectApiInput {
	return {
		name: input.name,
		kind: input.kind,
		status: input.status,
		client_id: input.clientId ?? null,
		income_goal: input.incomeGoal,
		start_date: input.startDate ?? null,
		target_date: input.targetDate ?? null,
		notes: input.notes ?? null,
	};
}

export class HttpProjectRepository implements ProjectRepository {
	constructor(private readonly http: HttpClient) {}

	async getProjects(): Promise<Project[]> {
		const response = await this.http.get<ProjectApi[]>(PATH);
		return unwrap(response, "No se pudieron cargar los proyectos.").map(toProject);
	}

	async getProject(id: string): Promise<Project | undefined> {
		const response = await this.http.get<ProjectApi>(`${PATH}/${encodeURIComponent(id)}`);
		if (response.status === 404) return undefined;

		return toProject(unwrap(response, "No se pudo cargar el proyecto."));
	}

	async createProject(input: ProjectInput): Promise<Project> {
		const response = await this.http.post<ProjectApi>(PATH, toBody(input));
		return toProject(unwrap(response, "No se pudo guardar el proyecto."));
	}

	async updateProject(id: string, input: ProjectInput): Promise<Project> {
		const response = await this.http.put<ProjectApi>(`${PATH}/${encodeURIComponent(id)}`, toBody(input));
		return toProject(unwrap(response, "No se pudo guardar el proyecto."));
	}

	async deleteProject(id: string): Promise<void> {
		unwrapEmpty(await this.http.delete(`${PATH}/${encodeURIComponent(id)}`), "No se pudo eliminar el proyecto.");
	}
}
