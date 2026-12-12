import { roundMoney } from "../../../core/lib/round-money";
import type { ClientAccountSale } from "./models/client-account-sale";
import type { ClientStatementEntry } from "./models/client-statement-entry";

const order = { Venta: 0, Abono: 1, "Nota de crédito": 2 } as const;

type Entry = Omit<ClientStatementEntry, "balance"> & { sortDate: string };

/** Un abono anterior a su venta (fecha de venta editada después) se ordena junto al cargo para no dar saldos negativos. */
const sortDateOf = (saleDate: string, date: string) => (date < saleDate ? saleDate : date);

/**
 * Estado de cuenta con saldo corrido: cada venta es un cargo y cada abono o nota de crédito lo baja.
 * Del más antiguo al más reciente; el mismo día, primero el cargo.
 */
export function buildClientStatement(sales: ClientAccountSale[]): ClientStatementEntry[] {
	const entries: Entry[] = sales.flatMap((sale) => [
		{
			key: `sale-${sale.folio}`,
			date: sale.date,
			sortDate: sale.date,
			kind: "Venta" as const,
			reference: sale.folio,
			detail: "Venta",
			charge: sale.total,
			payment: 0,
		},
		...sale.payments.map((payment) => ({
			key: `payment-${payment.id}`,
			date: payment.date,
			sortDate: sortDateOf(sale.date, payment.date),
			kind: "Abono" as const,
			reference: sale.folio,
			detail: `Abono · ${payment.method}${payment.reference ? ` · ${payment.reference}` : ""}`,
			charge: 0,
			payment: payment.amount,
		})),
		...sale.creditNotes.map((note) => ({
			key: `note-${note.id}`,
			date: note.date,
			sortDate: sortDateOf(sale.date, note.date),
			kind: "Nota de crédito" as const,
			reference: sale.folio,
			detail: `Nota de crédito · ${note.reason}`,
			charge: 0,
			payment: note.amount,
		})),
	]);

	entries.sort(
		(left, right) =>
			left.sortDate.localeCompare(right.sortDate) ||
			order[left.kind] - order[right.kind] ||
			left.reference.localeCompare(right.reference),
	);

	let running = 0;
	return entries.map((entry) => {
		running = roundMoney(running + entry.charge - entry.payment);
		return {
			key: entry.key,
			date: entry.date,
			kind: entry.kind,
			reference: entry.reference,
			detail: entry.detail,
			charge: entry.charge,
			payment: entry.payment,
			balance: running,
		};
	});
}
