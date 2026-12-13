import { Pencil } from "lucide-react";
import { formatAmount } from "@/core/lib/format-amount";
import { iconButtonStyles } from "@/shared/components/kit/styles";
import type { SalePayment } from "../../domain/models/sale-payment";
import { formatSaleDate } from "../format-sale-date";

interface SalePaymentHistoryProps {
	payments: SalePayment[];
	onEdit?: (payment: SalePayment) => void;
}

export default function SalePaymentHistory({ payments, onEdit }: SalePaymentHistoryProps) {
	if (payments.length === 0) {
		return (
			<p className="py-6 text-center text-xs text-muted-foreground">
				Aún no hay abonos registrados
			</p>
		);
	}

	return (
		<div className="space-y-2">
			{payments.map((payment) => (
				<div
					key={payment.id}
					className="flex flex-wrap items-start justify-between gap-3 rounded-lg border border-border p-3"
				>
					<div className="min-w-0 space-y-1">
						<p className="text-xs font-medium text-foreground">
							{formatSaleDate(payment.date)} · {payment.method}
							{payment.project ? ` · ${payment.project}` : ""}
						</p>
						{(payment.reference || payment.note) && (
							<p className="text-[11px] text-muted-foreground">
								{[payment.reference, payment.note].filter(Boolean).join(" · ")}
							</p>
						)}
					</div>
					<div className="flex items-center gap-1">
						<p className="text-sm font-semibold tabular-nums text-emerald-700 dark:text-emerald-400">
							{formatAmount(payment.amount)}
						</p>
						{onEdit && (
							<button
								type="button"
								onClick={() => onEdit(payment)}
								aria-label={`Editar abono de ${formatAmount(payment.amount)} del ${formatSaleDate(payment.date)}`}
								title="Editar abono"
								className={iconButtonStyles}
							>
								<Pencil aria-hidden="true" className="size-4" />
							</button>
						)}
					</div>
				</div>
			))}
		</div>
	);
}
