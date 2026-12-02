import type { Project } from "../../domain/models/project";
import type { ProjectRow } from "./project-row";

export interface ProjectsTableProps {
	rows: ProjectRow[];
	onEdit: (project: Project) => void;
}
