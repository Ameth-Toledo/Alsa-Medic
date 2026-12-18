import { formatAmount } from "@/core/lib/format-amount";
import type { RecentSaleStatus } from "../../domain/models/recent-sale-status";
import type { RecentSale } from "../../domain/models/recent-sale";
import { tableStyles } from "@/shared/components/kit/styles";

function statusClass(status: RecentSaleStatus) {
	return status === "Pagado"
		? "text-emerald-600 dark:text-emerald-400"
		: "text-amber-600 dark:text-amber-400";
}

export default function RecentSalesTable({ sales }: { sales: RecentSale[] }) {

	return (
		<section className="rounded-xl border border-border bg-background p-5">
			<div>
				<h2 className="text-sm font-semibold text-foreground">Ventas recientes</h2>
				<p className="mt-1 text-xs text-muted-foreground">
					Últimas ventas registradas
				</p>
			</div>

			<div className={`mt-4 ${tableStyles.scroll}`} tabIndex={0} role="region" aria-label="Ventas recientes">
				<table className={`${tableStyles.table} min-w-[560px]`}>
					<thead className={tableStyles.head}>
						<tr className={tableStyles.headRow}>
							<th scope="col" className={tableStyles.th}>Folio</th>
							<th scope="col" className={tableStyles.th}>Cliente</th>
							<th scope="col" className={`${tableStyles.th} text-right`}>Total</th>
							<th scope="col" className={`${tableStyles.th} text-right`}>Saldo</th>
							<th scope="col" className={tableStyles.th}>Estado</th>
						</tr>
					</thead>
					<tbody>
						{sales.map((sale) => (
							<tr key={sale.folio} className={tableStyles.row}>
								<td className={`${tableStyles.td} font-medium text-foreground`}>
									{sale.folio}
								</td>
								<td className={`${tableStyles.tdWrap} text-muted-foreground`}>
									{sale.cliente}
								</td>
								<td className={`${tableStyles.td} ${tableStyles.amount} text-foreground`}>
									{formatAmount(sale.total)}
								</td>
								<td className={`${tableStyles.td} ${tableStyles.amount} text-foreground`}>
									{formatAmount(sale.saldo)}
								</td>
								<td className={`${tableStyles.td} font-medium ${statusClass(sale.estado)}`}>
									{sale.estado}
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</section>
	);
}
