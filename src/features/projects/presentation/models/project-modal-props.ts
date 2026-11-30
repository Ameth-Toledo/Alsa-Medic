import type { Project } from "../../domain/models/project";
import type { ProjectForm } from "../../domain/models/project-form";

export interface ProjectModalProps {
	project?: Project;
	projects: Project[];
	clients: string[];
	onClose: () => void;
	onSave: (form: ProjectForm, current?: Project) => void;
}
