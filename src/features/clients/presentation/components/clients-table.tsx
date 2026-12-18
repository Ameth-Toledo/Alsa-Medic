import { Pencil } from "lucide-react";
import { formatAmount } from "../../../../core/lib/format-amount";
import BlobatarAvatar from "../../../../shared/components/kit/blobatar-avatar";
import {
	iconButtonStyles,
	tableStyles,
	toneStyles,
} from "../../../../shared/components/kit/styles";
import type { ClientsTableProps } from "../models/clients-table-props";

export default function ClientsTable({ rows, onEdit }: ClientsTableProps) {
	return (
		<div className={tableStyles.scroll} tabIndex={0} role="region" aria-label="Clientes">
			<table className={`${tableStyles.table} min-w-[940px]`}>
				<thead className={tableStyles.head}>
					<tr className={tableStyles.headRow}>
						<th className={tableStyles.th}>Cliente</th>
						<th className={tableStyles.th}>Contacto</th>
						<th className={`${tableStyles.th} text-right`}>Ventas</th>
						<th className={`${tableStyles.th} text-right`}>Facturado</th>
						<th className={`${tableStyles.th} text-right`}>Saldo (debe)</th>
						<th className={`${tableStyles.th} text-right`}>Acciones</th>
					</tr>
				</thead>
				<tbody>
					{rows.map((row) => {
						const { client } = row;
						const primaryContact = client.contact ?? client.phone ?? client.email;
						const secondaryContact = client.contact
							? client.phone ?? client.email
							: client.phone
								? client.email
								: undefined;

						return (
							<tr key={client.id} className={tableStyles.clickableRow}>
								<td className={tableStyles.td}>
									<div className="flex items-center gap-3">
										<BlobatarAvatar name={client.name} size={32} />
										<a href={row.detailHref} className={tableStyles.stretchedLink}>
											{client.name}
										</a>
									</div>
								</td>
								<td className={tableStyles.td}>
									{primaryContact ? (
										<>
											<span className="block text-foreground">
												{primaryContact}
											</span>
											{secondaryContact && (
												<span className="block text-[11px] text-muted-foreground">
													{secondaryContact}
												</span>
											)}
										</>
									) : (
										<span className="text-muted-foreground">—</span>
									)}
								</td>
								<td className={`${tableStyles.td} ${tableStyles.amount} text-foreground`}>
									{row.saleCount}
								</td>
								<td className={`${tableStyles.td} ${tableStyles.amount} text-foreground`}>
									{formatAmount(row.billed)}
								</td>
								<td
									className={`${tableStyles.td} ${tableStyles.amount} ${row.balance > 0 ? `font-semibold ${toneStyles.negative}` : toneStyles.muted}`}
								>
									{formatAmount(row.balance)}
								</td>
								<td className={`${tableStyles.td} text-right`}>
									<button
										type="button"
										onClick={(event) => {
											event.stopPropagation();
											onEdit(client);
										}}
										aria-label={`Editar ${client.name}`}
										title="Editar"
										className={iconButtonStyles}
									>
										<Pencil aria-hidden="true" className="size-4" />
									</button>
								</td>
							</tr>
						);
					})}
				</tbody>
			</table>
		</div>
	);
}
