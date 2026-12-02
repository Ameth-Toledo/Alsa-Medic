import type { ProjectDetail } from "../../domain/models/project-detail";

export interface ProjectDetailData {
	/** `undefined` si el proyecto no existe. */
	detail?: ProjectDetail;
	clients: string[];
}
