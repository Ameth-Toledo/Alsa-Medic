import { formatAmount } from "@/core/lib/format-amount";
import type { SalePayment } from "../../domain/models/sale-payment";
import { formatSaleDate } from "../format-sale-date";

export default function SalePaymentHistory({ payments }: { payments: SalePayment[] }) {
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
						</p>
						{(payment.reference || payment.note) && (
							<p className="text-[11px] text-muted-foreground">
								{[payment.reference, payment.note].filter(Boolean).join(" · ")}
							</p>
						)}
					</div>
					<p className="text-sm font-semibold tabular-nums text-emerald-600 dark:text-emerald-400">
						{formatAmount(payment.amount)}
					</p>
				</div>
			))}
		</div>
	);
}
