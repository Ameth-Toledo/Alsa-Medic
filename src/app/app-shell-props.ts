import type { DashboardShellProps } from "../shared/components/ui/dashboard-shell-props";

/** Los contadores y el asistente los pone la composición de la app. */
export type AppShellProps = Omit<DashboardShellProps, "badges" | "assistant">;
