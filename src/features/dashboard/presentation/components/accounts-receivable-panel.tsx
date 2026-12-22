import { formatAmount } from "@/core/lib/format-amount";
import type { AccountReceivable } from "../../domain/models/account-receivable";
import { tableStyles } from "@/shared/components/kit/styles";

export default function AccountsReceivablePanel({ accounts }: { accounts: AccountReceivable[] }) {

	return (
		<section className="rounded-xl border border-border bg-background p-5">
			<div>
				<h2 className="text-sm font-semibold text-foreground">
					Cuentas por cobrar
				</h2>
			</div>

			<div className={`mt-4 ${tableStyles.scroll}`}>
				<table className={tableStyles.table}>
					<thead className={tableStyles.head}>
						<tr className={tableStyles.headRow}>
							<th scope="col" className={tableStyles.th}>Cliente</th>
							<th scope="col" className={`${tableStyles.th} text-right`}>Saldo</th>
						</tr>
					</thead>
					<tbody>
						{accounts.map((account) => (
							<tr key={account.cliente} className={tableStyles.row}>
								<td className={`${tableStyles.tdWrap} text-muted-foreground`}>
									{account.cliente}
								</td>
								<td className={`${tableStyles.td} whitespace-nowrap text-right font-medium text-foreground`}>
									{formatAmount(account.saldo)}
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</section>
	);
}
