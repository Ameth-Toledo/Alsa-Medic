import type { Client } from "./client";
import type { ClientAccountFigures } from "./client-account-figures";
import type { ClientAccountPayment } from "./client-account-payment";
import type { ClientAccountSale } from "./client-account-sale";
import type { ClientStatementEntry } from "./client-statement-entry";

export interface ClientDetail {
	client: Client;
	figures: ClientAccountFigures;
	sales: ClientAccountSale[];
	/** Abonos de todas sus ventas, del más reciente al más antiguo. */
	payments: (ClientAccountPayment & { saleFolio: string })[];
	statement: ClientStatementEntry[];
	/** Ventas con saldo, la más antigua primero (a la que primero se aplica un abono). */
	pendingSales: ClientAccountSale[];
}
