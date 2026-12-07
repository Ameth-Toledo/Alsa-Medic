import { parseAmount } from "../../../../core/lib/text";
import type { Project } from "../models/project";
import type { ProjectForm } from "../models/project-form";
import type { ProjectInput } from "../models/project-input";
import type { ProjectKind } from "../models/project-kind";
import type { ProjectRepository } from "../repositories/project-repository";

export function buildProjectInput(form: ProjectForm): ProjectInput {
	return {
		name: form.name.trim(),
		kind: form.kind as ProjectKind,
		status: form.status,
		clientId: form.client || undefined,
		incomeGoal: parseAmount(form.incomeGoal) || 0,
		startDate: form.startDate || undefined,
		targetDate: form.targetDate || undefined,
		notes: form.notes.trim() || undefined,
	};
}

export class SaveProjectUseCase {
	constructor(private readonly repository: ProjectRepository) {}

	/** Recibe un formulario ya validado; crea o actualiza el proyecto. Las ventas lo siguen por su id, no por su nombre. */
	execute(form: ProjectForm, current?: Project): Promise<Project> {
		const input = buildProjectInput(form);

		return current ? this.repository.updateProject(current.id, input) : this.repository.createProject(input);
	}
}
