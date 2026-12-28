import { formatAmount } from "../../../../core/lib/format-amount";
import type { CategoryBreakdownCardProps } from "../models/category-breakdown-card-props";
import { cardStyles } from "../../../../shared/components/kit/styles";

export default function CategoryBreakdownCard({
	title,
	items,
	tone,
}: CategoryBreakdownCardProps) {
	const maximum = items[0]?.amount ?? 0;
	const barColor = tone === "income" ? "bg-emerald-500" : "bg-[#EB6834]";

	return (
		<section className={`${cardStyles.panel} break-inside-avoid`}>
			<div>
				<h2 className="text-sm font-semibold text-foreground">{title}</h2>
				<p className="mt-1 text-xs text-muted-foreground">
					Participación sobre el total
				</p>
			</div>

			{items.length === 0 ? (
				<p className="py-8 text-center text-xs text-muted-foreground">
					Sin movimientos
				</p>
			) : (
				<ul className="mt-4 space-y-3">
					{items.map((item) => {
						const width = maximum > 0 ? (item.amount / maximum) * 100 : 0;

						return (
							<li key={item.category}>
								<div className="flex items-baseline justify-between gap-3 text-xs">
									<span className="truncate text-foreground">
										{item.category}
									</span>
									<span className="shrink-0 font-medium tabular-nums text-foreground">
										{formatAmount(item.amount)}
									</span>
								</div>
								<div
									role="progressbar"
									aria-label={`${item.category}: ${formatAmount(item.amount)}`}
									aria-valuemin={0}
									aria-valuemax={maximum}
									aria-valuenow={item.amount}
									className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-muted"
								>
									<div
										className={`h-full rounded-full ${barColor}`}
										style={{ width: `${width}%` }}
									/>
								</div>
							</li>
						);
					})}
				</ul>
			)}
		</section>
	);
}
