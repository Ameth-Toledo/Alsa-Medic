import { ArrowDown, ArrowUp, Wallet } from "lucide-react";
import { formatAmount } from "../../../../core/lib/format-amount";
import { formatSignedAmount } from "../../../../core/lib/format-signed-amount";
import { SummaryGrid } from "../../../../shared/components/kit/summary-card";
import type { LedgerSummaryProps } from "../models/ledger-summary-props";

export default function LedgerSummary({ totals }: LedgerSummaryProps) {
	const { income, expense, balance } = totals;

	return (
		<SummaryGrid
			cards={[
				{ label: "Ingresos", value: formatAmount(income), detail: "En el filtro actual", Icon: ArrowUp, tone: "positive" },
				{ label: "Egresos", value: formatAmount(expense), detail: "En el filtro actual", Icon: ArrowDown, tone: "negative" },
				{
					label: "Balance",
					value: formatSignedAmount(balance),
					detail: balance > 0 ? "Positivo" : balance < 0 ? "Negativo" : "En equilibrio",
					Icon: Wallet,
					tone: balance > 0 ? "positive" : balance < 0 ? "negative" : "neutral",
				},
			]}
		/>
	);
}
