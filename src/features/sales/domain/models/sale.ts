import type { SaleConcept } from "./sale-concept";
import type { SaleCreditNote } from "./sale-credit-note";
import type { SalePayment } from "./sale-payment";

export interface Sale {
	folio: string;
	quotationFolio?: string;
	date: string;
	client: string;
	/** Id del cliente; las ventas guardadas antes solo traen `client`. */
	clientId?: string;
	project?: string;
	/** Id del proyecto; las ventas guardadas antes solo traen `project`. */
	projectId?: string;
	concepts: SaleConcept[];
	notes?: string;
	total: number;
	paid: number;
	payments?: SalePayment[];
	creditNotes?: SaleCreditNote[];
}
