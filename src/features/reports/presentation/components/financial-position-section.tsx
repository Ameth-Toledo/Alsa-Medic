import { Building2, Package, Scale, Users } from "lucide-react";
import { formatAmount } from "../../../../core/lib/format-amount";
import { formatResult } from "../../../../core/lib/format-result";
import { toneStyles } from "../../../../shared/components/kit/styles";
import type { FinancialPositionSectionProps } from "../models/financial-position-section-props";

export default function FinancialPositionSection({
	position,
}: FinancialPositionSectionProps) {
	const cards = [
		{
			label: "Por cobrar (clientes)",
			value: position.receivables,
			detail: "Saldos pendientes de clientes",
			Icon: Users,
			tone: toneStyles.positive,
		},
		{
			label: "Por pagar (proveedores)",
			value: position.payables,
			detail: "Compromisos pendientes",
			Icon: Building2,
			tone: toneStyles.negative,
		},
		{
			label: "Inventario a costo",
			value: position.inventory,
			detail: "Valor de existencias",
			Icon: Package,
			tone: toneStyles.neutral,
		},
		{
			label: "Posición neta",
			value: position.net,
			detail: "Por cobrar menos por pagar",
			Icon: Scale,
			tone: position.net >= 0 ? toneStyles.positive : toneStyles.negative,
			against: "en contra",
		},
	];

	return (
		<section
			aria-labelledby="financial-position-title"
			className="break-inside-avoid rounded-xl border border-border bg-background p-5"
		>
			<div>
				<h2
					id="financial-position-title"
					className="text-sm font-semibold text-foreground"
				>
					Posición financiera
				</h2>
				<p className="mt-1 text-xs text-muted-foreground">
					Lo que tienes por cobrar, por pagar y en inventario
				</p>
			</div>

			<div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
				{cards.map(({ label, value, detail, Icon, tone, against }) => (
					<div key={label} className="rounded-lg border border-border p-4">
						<div className="flex items-center justify-between gap-2">
							<p className="text-xs text-muted-foreground">{label}</p>
							<Icon aria-hidden="true" className="size-4 text-muted-foreground" />
						</div>
						<p className={`mt-3 text-lg font-semibold tabular-nums ${tone}`}>
							{against ? formatResult(value, against) : formatAmount(value)}
						</p>
						<p className="mt-1 text-[11px] text-muted-foreground">{detail}</p>
					</div>
				))}
			</div>
		</section>
	);
}
