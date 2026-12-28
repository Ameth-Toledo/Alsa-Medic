import { formatAmount } from "@/core/lib/format-amount";
import { Eye } from "lucide-react";
import BlobatarAvatar from "@/shared/components/kit/blobatar-avatar";
import { cardStyles } from "../../../../shared/components/kit/styles";

interface SaleClientPanelProps {
	client: string;
	totalBalance: number;
}

export default function SaleClientPanel({ client, totalBalance }: SaleClientPanelProps) {
	return (
		<section className={cardStyles.panel}>
			<div className="flex items-center gap-3">
				<BlobatarAvatar name={client} size={40} />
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
