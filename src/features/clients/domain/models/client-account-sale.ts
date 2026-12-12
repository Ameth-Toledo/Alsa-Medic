import type { ClientAccountCreditNote } from "./client-account-credit-note";
import type { ClientAccountPayment } from "./client-account-payment";

/** Una venta del cliente con lo que se le ha abonado y acreditado. */
export interface ClientAccountSale {
	folio: string;
	date: string;
	total: number;
	paid: number;
	credited: number;
	balance: number;
	payments: ClientAccountPayment[];
	creditNotes: ClientAccountCreditNote[];
}
