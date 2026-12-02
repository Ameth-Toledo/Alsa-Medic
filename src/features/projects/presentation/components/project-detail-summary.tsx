import { ArrowDown, CircleCheck, FileText, TrendingUp, Wallet } from "lucide-react";
import { formatAmount } from "../../../../core/lib/format-amount";
import { formatSignedAmount } from "../../../../core/lib/format-signed-amount";
import { SummaryGrid } from "../../../../shared/components/kit/summary-card";
import type { ProjectDetailSummaryProps } from "../models/project-detail-summary-props";

export default function ProjectDetailSummary({ figures }: ProjectDetailSummaryProps) {
	return (
		<SummaryGrid
			cards={[
				{ label: "Facturado", value: formatAmount(figures.billed), detail: "Total de ventas", Icon: FileText },
				{ label: "Cobrado", value: formatAmount(figures.collected), detail: "Ventas e ingresos manuales", Icon: CircleCheck, tone: "positive" },
				{ label: "Por cobrar", value: formatAmount(figures.due), detail: "Saldo de ventas", Icon: Wallet, tone: "negative" },
				{ label: "Egresos", value: formatAmount(figures.expenses), detail: "Gastos del proyecto", Icon: ArrowDown, tone: "negative" },
				{ label: "Utilidad (caja)", value: formatSignedAmount(figures.profit), detail: "Cobrado − Egresos", Icon: TrendingUp, tone: figures.profit < 0 ? "negative" : "positive" },
			]}
		/>
	);
}
