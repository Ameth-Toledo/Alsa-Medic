import { formatAmount } from "@/core/lib/format-amount";
import { Eye } from "lucide-react";

interface SaleClientPanelProps {
	client: string;
	totalBalance: number;
}

function getInitials(name: string) {
	return name
		.split(" ")
		.filter(Boolean)
		.slice(0, 2)
		.map((word) => word[0]?.toUpperCase() ?? "")
		.join("");
}

export default function SaleClientPanel({ client, totalBalance }: SaleClientPanelProps) {
	return (
		<section className="rounded-xl border border-border bg-background p-5">
			<div className="flex items-center gap-3">
				<span className="grid size-10 shrink-0 place-items-center rounded-full bg-muted text-xs font-semibold text-foreground">
					{getInitials(client)}
				</span>
				<div className="min-w-0 flex-1">
					<p className="truncate text-xs font-semibold text-foreground">{client}</p>
					<p className="mt-0.5 text-[11px] text-muted-foreground">
						Saldo total: {formatAmount(totalBalance)}
					</p>
				</div>
				<button
					type="button"
					disabled
					title="Detalle del cliente disponible en otro issue"
					aria-label={`Ver detalle de ${client}`}
					className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg text-muted-foreground opacity-50"
				>
					<Eye aria-hidden="true" className="size-4" />
				</button>
			</div>
		</section>
	);
}
