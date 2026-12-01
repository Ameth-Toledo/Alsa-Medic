"use client";

import { useSupplierCount } from "../features/suppliers/presentation/viewmodels/use-supplier-count";
import DashboardShell from "../shared/components/ui/dashboard-shell";
import type { AppShellProps } from "./app-shell-props";

/** Composición de la app: aquí se conectan las features con la estructura común. */
export default function AppShell(props: AppShellProps) {
	const suppliers = useSupplierCount();

	return (
		<DashboardShell {...props} badges={{ "/proveedores": suppliers ?? undefined }} />
	);
}
