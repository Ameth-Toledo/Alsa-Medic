"use client";

import { useSupplierCount } from "../features/suppliers/presentation/viewmodels/use-supplier-count";
import DashboardShell, {
	type DashboardShellProps,
} from "../shared/components/ui/dashboard-shell";

/** Composición de la app: aquí se conectan las features con la estructura común. */
export default function AppShell(props: Omit<DashboardShellProps, "badges">) {
	const suppliers = useSupplierCount();

	return (
		<DashboardShell {...props} badges={{ "/proveedores": suppliers ?? undefined }} />
	);
}
