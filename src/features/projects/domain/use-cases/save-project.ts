import { toIsoDate } from "../../../../core/lib/format-date";
import { isSameName, parseAmount } from "../../../../core/lib/text";
import type { SaleRepository } from "../../../sales/domain/repositories/sale-repository";
import type { Project } from "../models/project";
import type { ProjectKind } from "../models/project-kind";
import type { ProjectForm } from "../models/project-form";
import type { ProjectRepository } from "../repositories/project-repository";

export class SaveProjectUseCase {
	constructor(
		private readonly repository: ProjectRepository,
		private readonly sales: SaleRepository,
	) {}

	/** Recibe un formulario ya validado; crea o actualiza el proyecto. */
	execute(form: ProjectForm, current?: Project): Project {
		const nextNumber =
			Math.max(0, ...this.repository.getProjects().map((item) => item.number)) +
			1;

		const project: Project = {
			id: current?.id ?? `pro-${nextNumber}`,
			number: current?.number ?? nextNumber,
			createdAt: current?.createdAt ?? toIsoDate(new Date()),
			name: form.name.trim(),
			kind: form.kind as ProjectKind,
			status: form.status,
			client: form.client || undefined,
			incomeGoal: parseAmount(form.incomeGoal) || 0,
			startDate: form.startDate || undefined,
			targetDate: form.targetDate || undefined,
			notes: form.notes.trim() || undefined,
		};

		this.repository.saveProject(project);

		if (current && current.name !== project.name) {
			this.sales
				.getSales()
				.filter((sale) => isSameName(sale.project, current.name))
				.forEach((sale) =>
					this.sales.saveSale({ ...sale, project: project.name }),
				);
		}

		return project;
	}
}
