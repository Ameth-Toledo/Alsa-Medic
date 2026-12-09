import type { Project } from "../../../../features/projects/domain/models/project";
import type { ProjectKind } from "../../../../features/projects/domain/models/project-kind";
import type { ProjectStatus } from "../../../../features/projects/domain/models/project-status";
import { cleanText } from "../clean-text";
import { getFolioNumber } from "../get-folio-number";
import type { LegacyProject } from "../models/legacy-project";
import type { MigrationLookups } from "../models/migration-lookups";
import type { MigrationWarnings } from "../models/migration-warnings";

const kinds: Record<string, ProjectKind> = { producto: "Productos", servicio: "Servicios" };
const statuses: Record<string, ProjectStatus> = {
	activo: "Activo",
	pausado: "Pausado",
	completado: "Completado",
	cancelado: "Cancelado",
};

export function mapLegacyProjects(
	projects: LegacyProject[],
	lookups: MigrationLookups,
	warnings: MigrationWarnings,
): Project[] {
	return projects.map((project, index) => {
		const kind = kinds[(project.type ?? "").toLowerCase()];
		const status = statuses[(project.status ?? "").toLowerCase()];
		if (!kind) warnings.add(`Proyecto ${project.name}: tipo "${project.type ?? ""}" desconocido, se usó Productos.`);
		if (!status) warnings.add(`Proyecto ${project.name}: estado "${project.status ?? ""}" desconocido, se usó Activo.`);

		return {
			id: project.id,
			number: getFolioNumber(project.folio, index + 1),
			name: project.name.trim(),
			kind: kind ?? "Productos",
			status: status ?? "Activo",
			client: project.clientId ? lookups.clientNameById.get(project.clientId) : undefined,
			incomeGoal: project.goal ?? 0,
			startDate: cleanText(project.startDate),
			targetDate: cleanText(project.endDate),
			notes: cleanText(project.desc),
			createdAt: project.createdAt ?? new Date().toISOString(),
		};
	});
}
