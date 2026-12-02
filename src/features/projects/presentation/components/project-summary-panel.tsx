import { formatAmount } from "../../../../core/lib/format-amount";
import { KeyValueList, SidePanel } from "../../../../shared/components/kit/detail";
import type { ProjectSummaryPanelProps } from "../models/project-summary-panel-props";

export default function ProjectSummaryPanel({ detail }: ProjectSummaryPanelProps) {
	const { project, sales, figures } = detail;

	return (
		<SidePanel title="Resumen">
			<KeyValueList
				items={[
					{ label: "Clasificación", value: project.kind },
					{ label: "Ventas registradas", value: String(sales.length) },
					{ label: "Total facturado", value: formatAmount(figures.billed) },
					{ label: "Total cobrado", value: formatAmount(figures.collected) },
					{ label: "Saldo por cobrar", value: formatAmount(figures.due) },
					{ label: "Egresos del proyecto", value: formatAmount(figures.expenses) },
				]}
			/>
		</SidePanel>
	);
}
