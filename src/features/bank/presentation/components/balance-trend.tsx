import { ArrowDown, ArrowUp, TrendingDown, TrendingUp } from "lucide-react";
import { formatAmount } from "../../../../core/lib/format-amount";
import { formatSignedAmount } from "../../../../core/lib/format-signed-amount";
import { toneStyles } from "../../../../shared/components/kit/styles";
import type { BalanceTrendProps } from "../models/balance-trend-props";

/** Cómo va el mes: neto, ingresos y egresos, y los últimos meses en barras. */
export default function BalanceTrend({ trend, bars, monthLabel }: BalanceTrendProps) {
	const { income, expense, net, netChange } = trend;
	const improved = netChange !== null && netChange >= 0;

	return (
		<div className="flex min-w-0 flex-col gap-3 border-border md:w-96 md:shrink-0 md:border-l md:pl-6">
			<div className="flex items-center justify-between gap-2">
				<h3 className="text-xs text-muted-foreground">
					Este mes ({monthLabel})
				</h3>
				{netChange !== null && (
					<span
						className={`inline-flex items-center gap-1 text-[11px] font-medium ${improved ? toneStyles.positive : toneStyles.negative}`}
					>
						{improved ? (
							<TrendingUp aria-hidden="true" className="size-3.5" />
						) : (
							<TrendingDown aria-hidden="true" className="size-3.5" />
						)}
						{formatSignedAmount(netChange)} vs mes anterior
					</span>
				)}
			</div>
			<p
				className={`break-words text-xl font-semibold tabular-nums ${net < 0 ? toneStyles.negative : net > 0 ? toneStyles.positive : toneStyles.neutral}`}
			>
				{formatSignedAmount(net)}
				<span className="ml-2 text-xs font-normal text-muted-foreground">neto</span>
			</p>
			<div
				role="img"
				aria-label="Flujo neto de los últimos meses"
				className="flex h-20 flex-1 items-end gap-2 md:h-auto md:min-h-20"
			>
				{bars.map((bar, index) => (
					<span
						key={index}
						style={{ height: `${bar.height}%` }}
						className={`flex-1 rounded-sm ${bar.negative ? "bg-[#EB6834]" : "bg-[#2A78D6]"} ${index === bars.length - 1 ? "" : "opacity-70"}`}
					/>
				))}
			</div>
			<p className="text-[11px] text-muted-foreground">Neto mensual · últimos {bars.length} meses</p>
			<p className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-muted-foreground">
				<span className="inline-flex items-center gap-1">
					<ArrowUp aria-hidden="true" className="size-3" />
					{formatAmount(income)}
				</span>
				<span className="inline-flex items-center gap-1">
					<ArrowDown aria-hidden="true" className="size-3" />
					{formatAmount(expense)}
				</span>
			</p>
		</div>
	);
}
