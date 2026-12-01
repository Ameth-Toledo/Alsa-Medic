import type { DashboardShellProps } from "../shared/components/ui/dashboard-shell-props";

/** Los contadores los pone la composición de la app. */
export type AppShellProps = Omit<DashboardShellProps, "badges">;
