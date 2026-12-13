import {
	ArrowDownRight,
	ArrowUpRight,
	ListOrdered,
	Percent,
	Scale,
} from "lucide-react";
import { formatAmount } from "../../../../core/lib/format-amount";
import { toneStyles } from "../../../../shared/components/kit/styles";
import type { Tone } from "../../../../shared/components/kit/types/tone";
import { formatResult } from "../../../../core/lib/format-result";
import { formatMargin } from "../lib/format-margin";
import type { IncomeStatementSectionProps } from "../models/income-statement-section-props";

interface MetricProps {
	label: string;
	value: string;
	detail: string;
	Icon: typeof Scale;
	tone: Tone;
}

function Metric({ label, value, detail, Icon, tone }: MetricProps) {
	return (
		<div className="rounded-lg border border-border p-4">
			<div className="flex items-center justify-between gap-2">
				<p className="text-xs text-muted-foreground">{label}</p>
				<Icon aria-hidden="true" className="size-4 text-muted-foreground" />
			</div>
			<p className={`mt-3 text-lg font-semibold tabular-nums ${toneStyles[tone]}`}>
				{value}
			</p>
			<p className="mt-1 text-[11px] text-muted-foreground">{detail}</p>
		</div>
	);
}

export default function IncomeStatementSection({
	statement,
}: IncomeStatementSectionProps) {
	const profitTone: Tone = statement.profit >= 0 ? "positive" : "negative";

	return (
		<section
			aria-labelledby="income-statement-title"
			className="break-inside-avoid rounded-xl border border-border bg-background p-5"
		>
			<div>
				<h2
					id="income-statement-title"
					className="text-sm font-semibold text-foreground"
				>
					Estado de resultados
				</h2>
				<p className="mt-1 text-xs text-muted-foreground">
					Ingresos y egresos sobre base caja
				</p>
			</div>

			<div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
				<Metric
					label="Ingresos totales"
					value={formatAmount(statement.income)}
					detail="Cobros del periodo"
					Icon={ArrowUpRight}
					tone={statement.income > 0 ? "positive" : "muted"}
				/>
				<Metric
					label="Egresos totales"
					value={formatAmount(statement.expenses)}
					detail="Pagos del periodo"
					Icon={ArrowDownRight}
					tone={statement.expenses > 0 ? "negative" : "muted"}
				/>
				<Metric
					label="Utilidad neta"
					value={formatResult(statement.profit, "de pérdida")}
					detail="Ingresos menos egresos"
					Icon={Scale}
					tone={profitTone}
				/>
				<Metric
					label="Margen neto"
					value={formatMargin(statement.margin)}
					detail="Utilidad sobre ingresos"
					Icon={Percent}
					tone={profitTone}
				/>
				<Metric
					label="Movimientos"
					value={String(statement.movementCount)}
					detail="Registros base caja"
					Icon={ListOrdered}
					tone="neutral"
				/>
			</div>
		</section>
	);
}
