import { toneStyles } from "./styles";
import type { SummaryGridProps } from "./types/summary-grid-props";
import type { SummaryCardProps } from "./types/summary-card-props";

export function SummaryCard({
	label,
	value,
	detail,
	Icon,
	tone = "neutral",
}: SummaryCardProps) {
	return (
		<article className="min-w-0 rounded-xl border border-border bg-background p-5">
			<div className="flex items-center justify-between gap-2">
				<p className="text-xs text-muted-foreground">{label}</p>
				<Icon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
			</div>
			<p
				className={`mt-3 break-words text-xl font-semibold tabular-nums ${toneStyles[tone]}`}
			>
				{value}
			</p>
			{detail && <p className="mt-1 text-xs text-muted-foreground">{detail}</p>}
		</article>
	);
}

/** Con `columns={3}` van tres por fila y la última fila ocupa todo el ancho. */
export function SummaryGrid({ cards, columns }: SummaryGridProps) {
	return (
		<div
			className={
				columns === 3
					? "flex flex-wrap gap-4 *:grow *:basis-full sm:*:basis-[calc(33.333%-0.667rem)]"
					: "grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(min(100%,11rem),1fr))]"
			}
		>
			{cards.map((card) => (
				<SummaryCard key={card.label} {...card} />
			))}
		</div>
	);
}
