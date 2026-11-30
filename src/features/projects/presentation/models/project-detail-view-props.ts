import type { ReactNode } from "react";
import type { Project } from "../../domain/models/project";

export interface ProjectDetailViewProps {
	/** `onSaved` vuelve a leer los datos del detalle. */
	renderSaleModal: (
		project: Project,
		projects: Project[],
		onClose: () => void,
		onSaved: () => void,
	) => ReactNode;
	renderTransactionModal: (
		type: "Ingreso" | "Egreso",
		project: Project,
		projects: Project[],
		onClose: () => void,
		onSaved: () => void,
	) => ReactNode;
}
