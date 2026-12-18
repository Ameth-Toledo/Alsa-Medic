import type { LowStockItem } from "../../domain/models/low-stock-item";
import { tableStyles } from "@/shared/components/kit/styles";

export default function LowStockPanel({ items }: { items: LowStockItem[] }) {

	return (
		<section className="rounded-xl border border-border bg-background p-5">
			<div>
				<h2 className="text-sm font-semibold text-foreground">Stock bajo</h2>
			</div>

			<div className={`mt-4 ${tableStyles.scroll}`}>
				<table className={tableStyles.table}>
					<thead className={tableStyles.head}>
						<tr className={tableStyles.headRow}>
							<th scope="col" className={tableStyles.th}>Producto</th>
							<th scope="col" className={`${tableStyles.th} text-right`}>Stock</th>
							<th scope="col" className={`${tableStyles.th} text-right`}>Mínimo</th>
						</tr>
					</thead>
					<tbody>
						{items.map((item) => (
							<tr key={item.name} className={tableStyles.row}>
								<td className={`${tableStyles.tdWrap} leading-5 text-muted-foreground`}>
									{item.name}
								</td>
								<td className={`${tableStyles.td} whitespace-nowrap text-right font-semibold text-[#EB6834]`}>
									{item.stock}
								</td>
								<td className={`${tableStyles.td} whitespace-nowrap text-right font-medium text-foreground`}>
									{item.minimum}
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</section>
	);
}
