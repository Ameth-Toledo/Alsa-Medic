import type { ProjectClientOption } from "../models/project-client-option";

/** Puerto hacia Clientes: los que se pueden elegir como cliente principal. */
export interface ProjectClientsPort {
	getClients(): Promise<ProjectClientOption[]>;
}
