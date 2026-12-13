import { ArrowDown, ArrowUp, TrendingDown, TrendingUp } from "lucide-react";
import { formatAmount } from "../../../../core/lib/format-amount";
import { toneStyles } from "../../../../shared/components/kit/styles";
import type { BalanceTrendProps } from "../models/balance-trend-props";

/** Cómo va el mes: neto, ingresos y egresos, y los últimos meses en barras. */
export default function BalanceTrend({ trend, bars, monthLabel }: BalanceTrendProps) {
	const { income, expense, net, netChange } = trend;
	const improved = netChange !== null && netChange >= 0;

	return (
		<div className="flex min-w-0 flex-col gap-3 border-border lg:flex-1 lg:border-l lg:pl-8">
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
						{formatAmount(Math.abs(netChange))} {improved ? "más" : "menos"} que el mes anterior
					</span>
				)}
			</div>
			<p
				className={`break-words text-xl font-semibold tabular-nums ${net < 0 ? toneStyles.negative : net > 0 ? toneStyles.positive : toneStyles.neutral}`}
			>
				{formatAmount(Math.abs(net))}
				<span className="ml-2 text-xs font-normal text-muted-foreground">{net < 0 ? "déficit" : "neto"}</span>
			</p>
			<div
				role="group"
				aria-label="Flujo neto de los últimos meses"
				className="flex h-24 items-end gap-3 lg:h-auto lg:min-h-28 lg:flex-1"
			>
				{bars.map((bar, index) => (
					<div
						key={bar.month + index}
						tabIndex={0}
						aria-label={`${bar.month}: ${formatAmount(Math.abs(bar.net))} de ${bar.net < 0 ? "déficit" : "neto"}`}
						className="group/bar relative flex h-full flex-1 cursor-default items-end rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
					>
						<span
							aria-hidden="true"
							style={{ bottom: `calc(${bar.height}% + 0.5rem)` }}
							className="pointer-events-none absolute left-1/2 z-10 hidden -translate-x-1/2 whitespace-nowrap rounded-lg border border-border bg-background px-3 py-2 text-xs shadow-lg group-hover/bar:block group-focus-visible/bar:block"
						>
							<span className="block font-medium text-foreground">{bar.month}</span>
							<span className="block text-muted-foreground">
								{bar.net < 0 ? "Déficit" : "Neto"}:{" "}
								<span
									className={`font-medium ${bar.net < 0 ? toneStyles.negative : bar.net > 0 ? toneStyles.positive : toneStyles.neutral}`}
								>
									{formatAmount(Math.abs(bar.net))}
								</span>
							</span>
						</span>
						<span
							aria-hidden="true"
							style={{ height: `${bar.height}%` }}
							className={`w-full rounded-sm transition-[opacity,filter] duration-150 group-hover/bar:opacity-100 group-hover/bar:brightness-110 group-focus-visible/bar:opacity-100 ${bar.negative ? "bg-[#EB6834]" : "bg-[#2A78D6]"} ${index === bars.length - 1 ? "" : "opacity-70"}`}
						/>
					</div>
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
