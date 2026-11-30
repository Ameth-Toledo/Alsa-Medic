"use client";

import AssistantLauncher from "../features/assistant/presentation/components/assistant-launcher";
import { useSupplierCount } from "../features/suppliers/presentation/viewmodels/use-supplier-count";
import DashboardShell from "../shared/components/ui/dashboard-shell";
import type { DashboardShellProps } from "../shared/components/ui/dashboard-shell-props";
import { askAssistantUseCase } from "./di/assistant-use-cases";

/** Composición de la app: aquí se conectan las features con la estructura común. */
export default function AppShell(props: Omit<DashboardShellProps, "badges" | "assistant">) {
	const suppliers = useSupplierCount();

	return (
		<DashboardShell
			{...props}
			badges={{ "/proveedores": suppliers ?? undefined }}
			assistant={
				<AssistantLauncher
					askAssistant={(question, today) =>
						askAssistantUseCase.execute(question, today)
					}
				/>
			}
		/>
	);
}
