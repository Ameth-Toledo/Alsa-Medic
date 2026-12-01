"use client";

import { useInventoryCount } from "../features/inventory/presentation/viewmodels/use-inventory-count";
import { useSupplierCount } from "../features/suppliers/presentation/viewmodels/use-supplier-count";
import DashboardShell from "../shared/components/ui/dashboard-shell";
import type { AppShellProps } from "./app-shell-props";

/** Composición de la app: aquí se conectan las features con la estructura común. */
export default function AppShell(props: AppShellProps) {
	const suppliers = useSupplierCount();
	const lowStock = useInventoryCount();
	const inventoryBadge = lowStock ? (
		<span className="inline-flex min-w-5 items-center justify-center rounded-full bg-red-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-red-600 dark:text-red-400">
			{lowStock}
		</span>
	) : undefined;

	return (
		<DashboardShell
			{...props}
			badges={{
				"/proveedores": suppliers ?? undefined,
				"/inventario": inventoryBadge,
			}}
		/>
	);
}
