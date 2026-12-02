import type { ReactNode } from "react";

export interface DashboardShellProps {
	activeHref?: string;
	headerLabel?: string;
	/** Contadores del menú lateral, por ruta. */
	badges?: Record<string, ReactNode | undefined>;
	children?: ReactNode;
}
