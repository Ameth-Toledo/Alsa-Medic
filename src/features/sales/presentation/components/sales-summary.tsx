import { formatAmount } from "@/core/lib/format-amount";
import { BadgeCheck, Receipt, Wallet } from "lucide-react";
import { SummaryGrid } from "@/shared/components/kit/summary-card";
import type { Sale } from "../../domain/models/sale";

export default function SalesSummary({ sales }: { sales: Sale[] }) {
	const cards = [
		{
			label: "Total facturado",
			value: formatAmount(
				sales.reduce((sum, sale) => sum + sale.total, 0),
			),
			detail: `${sales.length} ventas`,
			Icon: Receipt,
		},
		{
			label: "Total cobrado",
			value: formatAmount(
				sales.reduce((sum, sale) => sum + sale.paid, 0),
			),
			detail: "Abonos aplicados",
			Icon: BadgeCheck,
		},
		{
			label: "Por cobrar",
			value: formatAmount(
				sales.reduce(
					(sum, sale) => sum + Math.max(0, sale.total - sale.paid),
					0,
				),
			),
			detail: "Saldo pendiente",
			Icon: Wallet,
		},
	];

	return <SummaryGrid cards={cards} />;
}
