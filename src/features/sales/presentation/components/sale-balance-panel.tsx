import { formatAmount } from "@/core/lib/format-amount";
import { DollarSign } from "lucide-react";
import type { Sale } from "../../domain/models/sale";
import { getSaleBalance, getSaleCredit, getSaleProgress } from "../../domain/sale-status-rules";
import { cardStyles } from "../../../../shared/components/kit/styles";

interface SaleBalancePanelProps {
	sale: Sale;
	onRegisterPayment: () => void;
	paymentOpen?: boolean;
}

export default function SaleBalancePanel({
	sale,
	onRegisterPayment,
	paymentOpen,
}: SaleBalancePanelProps) {
	const balance = getSaleBalance(sale);
	const credit = getSaleCredit(sale);
	const progress = getSaleProgress(sale);

	return (
		<section className={cardStyles.panel}>
			<p className="text-xs text-muted-foreground">Saldo pendiente</p>
			<p
				className={`mt-2 text-2xl font-semibold tabular-nums ${
					balance > 0
						? "text-red-600 dark:text-red-400"
						: "text-emerald-600 dark:text-emerald-400"
				}`}
			>
				{formatAmount(balance)}
			</p>

			<div className="mt-4">
				<div className="h-2 overflow-hidden rounded-full bg-muted">
					<div
						className="h-full rounded-full bg-[#D5FF66]"
						style={{ width: `${progress}%` }}
					/>
				</div>
				<p className="mt-2 text-[11px] text-muted-foreground">
					{progress}% liquidado · {formatAmount(sale.paid + credit)} de{" "}
					{formatAmount(sale.total)}
				</p>
			</div>

			<dl className="mt-5 space-y-2 border-t border-border pt-4 text-xs">
				<div className="flex justify-between gap-3">
					<dt className="text-muted-foreground">Total de la venta</dt>
					<dd className="font-medium tabular-nums text-foreground">
						{formatAmount(sale.total)}
					</dd>
				</div>
				<div className="flex justify-between gap-3">
					<dt className="text-muted-foreground">Abonado</dt>
					<dd
						className={`font-medium tabular-nums ${
							sale.paid > 0
								? "text-emerald-600 dark:text-emerald-400"
								: "text-foreground"
						}`}
					>
						{formatAmount(sale.paid)}
					</dd>
				</div>
				<div className="flex justify-between gap-3">
					<dt className="text-muted-foreground">Notas de crédito</dt>
					<dd
						className={`font-medium tabular-nums ${
							credit > 0
								? "text-amber-600 dark:text-amber-400"
								: "text-foreground"
						}`}
					>
						{formatAmount(credit)}
					</dd>
				</div>
				<div className="flex justify-between gap-3">
					<dt className="text-muted-foreground">Saldo</dt>
					<dd className="font-medium tabular-nums text-foreground">
						{formatAmount(balance)}
					</dd>
				</div>
			</dl>

			<button
				type="button"
				onClick={onRegisterPayment}
				disabled={balance === 0}
				aria-expanded={paymentOpen}
				aria-controls="register-payment-panel"
				className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#D5FF66] px-4 py-2 text-xs font-medium text-[#0a0a0a] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
			>
				<DollarSign aria-hidden="true" className="size-4" />
				Registrar abono
			</button>
		</section>
	);
}
