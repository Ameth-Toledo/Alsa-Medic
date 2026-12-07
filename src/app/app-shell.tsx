"use client";

import { useAuthSession } from "../features/auth/presentation/viewmodels/use-auth-session";
import AssistantLauncher from "../features/assistant/presentation/components/assistant-launcher";
import { useClientCount } from "../features/clients/presentation/viewmodels/use-client-count";
import { useInventoryCount } from "../features/inventory/presentation/viewmodels/use-inventory-count";
import { useDocumentBrandSync } from "../features/settings/presentation/viewmodels/use-document-brand-sync";
import { useSupplierCount } from "../features/suppliers/presentation/viewmodels/use-supplier-count";
import DashboardShell from "../shared/components/ui/dashboard-shell";
import type { AppShellProps } from "./app-shell-props";
import { askAssistantUseCase } from "./di/assistant-use-cases";

/** Composición de la app: aquí se conectan las features con la estructura común. */
export default function AppShell(props: AppShellProps) {
	const { session, logout } = useAuthSession();
	useDocumentBrandSync();
	const suppliers = useSupplierCount();
	const lowStock = useInventoryCount();
	const clientsWithDebt = useClientCount();
	const clientBadge = clientsWithDebt ? (
		<span className="inline-flex min-w-5 items-center justify-center rounded-full bg-red-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-red-600 dark:text-red-400">
			{clientsWithDebt}
		</span>
	) : undefined;
	const inventoryBadge = lowStock ? (
		<span className="inline-flex min-w-5 items-center justify-center rounded-full bg-red-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-red-600 dark:text-red-400">
			{lowStock}
		</span>
	) : undefined;

	return (
		<DashboardShell
			{...props}
			account={session ? { name: session.name, email: session.email } : undefined}
			// Sin sesión no hay nada que cerrar: el botón solo aparece con sesión.
			onLogout={session ? logout : undefined}
			badges={{
				"/clientes": clientBadge,
				"/proveedores": suppliers ?? undefined,
				"/inventario": inventoryBadge,
			}}
			assistant={
				<AssistantLauncher
					askAssistant={(question, today, history) =>
						askAssistantUseCase.execute(question, today, history)
					}
				/>
			}
		/>
	);
}
