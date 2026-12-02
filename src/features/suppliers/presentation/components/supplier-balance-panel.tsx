import { Check, TriangleAlert } from "lucide-react";
import { formatAmount } from "../../../../core/lib/format-amount";
import { SidePanel } from "../../../../shared/components/kit/detail";
import { buttonStyles, toneStyles } from "../../../../shared/components/kit/styles";
import type { SupplierBalancePanelProps } from "../models/supplier-balance-panel-props";

export default function SupplierBalancePanel({ balance, onPay }: SupplierBalancePanelProps) {
	const owes = balance > 0;

	return (
		<SidePanel title="Saldo por pagar">
			<p className={`break-words text-3xl font-bold tabular-nums ${owes ? toneStyles.negative : toneStyles.positive}`}>
				{formatAmount(balance)}
			</p>
			{owes ? (
				<>
					<p className={`flex gap-2 text-xs ${toneStyles.negative}`}>
						<TriangleAlert aria-hidden="true" className="size-4 shrink-0" />
						Le debes {formatAmount(balance)} a este proveedor.
					</p>
					<button type="button" onClick={onPay} className={buttonStyles.primary}>
						$ Pagar ahora
					</button>
				</>
			) : (
				<p className={`flex gap-2 text-xs ${toneStyles.positive}`}>
					<Check aria-hidden="true" className="size-4 shrink-0" />
					No le debes nada a este proveedor.
				</p>
			)}
		</SidePanel>
	);
}
