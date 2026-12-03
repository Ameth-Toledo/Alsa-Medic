import type { DashboardShellProps } from "../shared/components/ui/dashboard-shell-props";

/** Los contadores, el asistente y la sesión los pone la composición de la app. */
export type AppShellProps = Omit<DashboardShellProps, "badges" | "assistant" | "account" | "onLogout">;
