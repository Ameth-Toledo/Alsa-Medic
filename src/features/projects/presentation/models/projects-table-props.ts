import type { Sale } from "../../../sales/domain/models/sale";
import type { Project } from "../../domain/models/project";

export interface ProjectsTableProps {
	projects: Project[];
	sales: Sale[];
	onEdit: (project: Project) => void;
}
