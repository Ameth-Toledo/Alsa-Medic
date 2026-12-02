import { ArrowLeftRight, CircleCheck, ShoppingCart, Wallet } from "lucide-react";
import { formatAmount } from "../../../../core/lib/format-amount";
import { SummaryGrid } from "../../../../shared/components/kit/summary-card";
import type { SupplierDetailSummaryProps } from "../models/supplier-detail-summary-props";

export default function SupplierDetailSummary({
	balance,
	movementCount,
}: SupplierDetailSummaryProps) {
	const owes = balance.balance > 0;

	return (
		<SummaryGrid
			columns={3}
			cards={[
				{ label: "Invertido/Comprado", value: formatAmount(balance.invested), detail: "Acumulado", Icon: ShoppingCart },
				{ label: "Pagado", value: formatAmount(balance.paid), detail: "Abonado al proveedor", Icon: CircleCheck, tone: "positive" },
				{ label: "Saldo (debemos)", value: formatAmount(balance.balance), detail: owes ? "Por pagar" : "Al corriente", Icon: Wallet, tone: owes ? "negative" : "neutral" },
				{ label: "Movimientos", value: String(movementCount), detail: "Compras y pagos", Icon: ArrowLeftRight },
			]}
		/>
	);
}
