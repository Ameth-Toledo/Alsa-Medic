"use client";

import { formatAmount } from "../../../../core/lib/format-amount";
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
import type { MonthlyFlowSectionProps } from "../models/monthly-flow-section-props";
import { cardStyles } from "../../../../shared/components/kit/styles";

const INCOME_COLOR = "#2A78D6";
const EXPENSE_COLOR = "#EB6834";

function formatTick(value: number) {
	return value === 0 ? "$0" : `$${Math.round(value / 1000)}k`;
}

function FlowTooltip({ active, payload, label }: TooltipContentProps) {
	if (!active || !payload?.length) return null;

	return (
		<div className="rounded-lg border border-border bg-background px-3 py-2 text-xs shadow-lg">
			<p className="font-medium text-foreground">{label}</p>
			{payload.map((entry) => (
				<p key={String(entry.dataKey ?? entry.name)} className="text-muted-foreground">
					{entry.name}:{" "}
					<span className="font-medium text-foreground">
						{formatAmount(Number(entry.value))}
					</span>
				</p>
			))}
		</div>
	);
}

export default function MonthlyFlowSection({
	flow,
	ticks,
}: MonthlyFlowSectionProps) {
	const top = ticks[ticks.length - 1] ?? 1000;

	return (
		<section
			aria-labelledby="monthly-flow-title"
			className={`${cardStyles.panel} break-inside-avoid`}
		>
			<div className="flex flex-wrap items-center justify-between gap-3">
				<div>
					<h2
						id="monthly-flow-title"
						className="text-sm font-semibold text-foreground"
					>
						Flujo mensual
					</h2>
					<p className="mt-1 text-xs text-muted-foreground">
						Ingresos y egresos de los últimos 6 meses
					</p>
				</div>
				<div className="flex items-center gap-4 text-[11px] text-muted-foreground">
					<span className="inline-flex items-center gap-2">
						<span
							className="size-2 rounded-sm"
							style={{ backgroundColor: INCOME_COLOR }}
						/>
						Ingresos
					</span>
					<span className="inline-flex items-center gap-2">
						<span
							className="size-2 rounded-sm"
							style={{ backgroundColor: EXPENSE_COLOR }}
						/>
						Egresos
					</span>
				</div>
			</div>

			<div className="mt-6 h-64 w-full">
				<ResponsiveContainer width="100%" height="100%">
					<BarChart
						data={flow}
						barGap={4}
						margin={{ top: 0, right: 8, bottom: 0, left: 0 }}
					>
						<CartesianGrid vertical={false} stroke="var(--border)" />
						<XAxis
							dataKey="month"
							tickLine={false}
							axisLine={false}
							tick={{ fill: "var(--muted-foreground)", fontSize: 10 }}
						/>
						<YAxis
							domain={[0, top]}
							ticks={ticks}
							tickFormatter={formatTick}
							tickLine={false}
							axisLine={false}
							width={48}
							tick={{ fill: "var(--muted-foreground)", fontSize: 10 }}
						/>
						<Tooltip
							content={(props) => <FlowTooltip {...props} />}
							cursor={{ fill: "transparent", stroke: "none" }}
							wrapperStyle={{
								background: "transparent",
								border: "none",
								boxShadow: "none",
								padding: 0,
							}}
						/>
						<Bar
							dataKey="income"
							name="Ingresos"
							fill={INCOME_COLOR}
							radius={[2, 2, 0, 0]}
							maxBarSize={18}
						/>
						<Bar
							dataKey="expenses"
							name="Egresos"
							fill={EXPENSE_COLOR}
							radius={[2, 2, 0, 0]}
							maxBarSize={18}
						/>
					</BarChart>
				</ResponsiveContainer>
			</div>
		</section>
	);
}
