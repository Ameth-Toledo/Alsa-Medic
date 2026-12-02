import type { ReactNode } from "react";
import type { ShellAccount } from "./shell-account";

export interface DashboardShellProps {
	activeHref?: string;
	headerLabel?: string;
	/** Contadores del menú lateral, por ruta. */
	badges?: Record<string, ReactNode | undefined>;
	/** Botón flotante u otro elemento global que define la app. */
	assistant?: ReactNode;
	/** Administrador con la sesión abierta. */
	account?: ShellAccount;
	onLogout?: () => void;
	children?: ReactNode;
}
