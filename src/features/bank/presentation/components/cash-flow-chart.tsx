"use client";

import {
	Bar,
	BarChart,
	CartesianGrid,
	ResponsiveContainer,
	Tooltip,
	type TooltipContentProps,
	XAxis,
	YAxis,
} from "recharts";
import { formatAmount } from "../../../../core/lib/format-amount";
import type { MonthlyCashFlow } from "../../../transactions/domain/models/monthly-cash-flow";
import { formatThousandsTick, getAxisTicks, getMonthLabel } from "../../../../core/lib/chart-axis";

const INCOME_COLOR = "#2A78D6";
const EXPENSE_COLOR = "#EB6834";

function FlowTooltip({ active, payload, label }: TooltipContentProps) {
	if (!active || !payload?.length) return null;

	return (
		<div className="rounded-lg border border-border bg-background px-3 py-2 text-xs shadow-lg">
			<p className="font-medium text-foreground">{label}</p>
			{payload.map((entry) => (
				<p key={String(entry.dataKey)} className="text-muted-foreground">
					{entry.name}:{" "}
					<span className="font-medium text-foreground">
						{formatAmount(Number(entry.value))}
					</span>
				</p>
			))}
		</div>
	);
}

export default function CashFlowChart({ flow }: { flow: MonthlyCashFlow[] }) {
	const data = flow.map((item) => ({ ...item, month: getMonthLabel(item.key) }));
	const ticks = getAxisTicks(
		Math.max(...flow.flatMap((item) => [item.income, item.expense])),
	);
	const legend = [
		{ label: "Entradas", color: INCOME_COLOR },
		{ label: "Salidas", color: EXPENSE_COLOR },
	];

	return (
		<section className="rounded-xl border border-border bg-background p-5">
			<div className="flex flex-wrap items-center justify-between gap-3">
				<div>
					<h2 className="text-sm font-semibold text-foreground">Flujo de efectivo</h2>
					<p className="mt-1 text-xs text-muted-foreground">
						Entradas vs salidas · 6 meses
					</p>
				</div>
				<div className="flex items-center gap-4 text-[11px] text-muted-foreground">
					{legend.map((item) => (
						<span key={item.label} className="inline-flex items-center gap-2">
							<span
								className="size-2 rounded-sm"
								style={{ backgroundColor: item.color }}
							/>
							{item.label}
						</span>
					))}
				</div>
			</div>

			<div className="mt-6 h-60 w-full">
				<ResponsiveContainer width="100%" height="100%">
					<BarChart data={data} barGap={4} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
						<CartesianGrid vertical={false} stroke="var(--border)" />
						<XAxis
							dataKey="month"
							interval={0}
							tickLine={false}
							axisLine={false}
							tick={{ fill: "var(--muted-foreground)", fontSize: 10 }}
						/>
						<YAxis
							domain={[0, ticks[ticks.length - 1]]}
							ticks={ticks}
							tickFormatter={formatThousandsTick}
							tickLine={false}
							axisLine={false}
							width={48}
							tick={{ fill: "var(--muted-foreground)", fontSize: 10 }}
						/>
						<Tooltip
							content={(props) => <FlowTooltip {...props} />}
							cursor={{ fill: "transparent", stroke: "none" }}
						/>
						<Bar dataKey="income" name="Entradas" fill={INCOME_COLOR} radius={[2, 2, 0, 0]} maxBarSize={18} />
						<Bar dataKey="expense" name="Salidas" fill={EXPENSE_COLOR} radius={[2, 2, 0, 0]} maxBarSize={18} />
					</BarChart>
				</ResponsiveContainer>
			</div>
		</section>
	);
}
