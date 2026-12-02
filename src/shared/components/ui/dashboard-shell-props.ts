import type { ReactNode } from "react";

export interface DashboardShellProps {
	activeHref?: string;
	headerLabel?: string;
	/** Contadores del menú lateral, por ruta. */
	badges?: Record<string, ReactNode | undefined>;
	/** Botón flotante u otro elemento global que define la app. */
	assistant?: ReactNode;
	children?: ReactNode;
}
