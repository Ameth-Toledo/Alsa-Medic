import type { Project } from "../../domain/models/project";
import type { ProjectClientOption } from "../../domain/models/project-client-option";
import type { ProjectForm } from "../../domain/models/project-form";

export interface ProjectModalProps {
	project?: Project;
	projects: Project[];
	clients: ProjectClientOption[];
	onClose: () => void;
	/** Debe lanzar si no se pudo guardar; el formulario muestra el mensaje y se queda abierto. */
	onSave: (form: ProjectForm, current?: Project) => Promise<void>;
}
