import type { Quotation } from "./quotation";
import type { QuotationClientSale } from "./quotation-client-sale";

/** Estado de cuenta del cliente: sus ventas con saldo y sus cotizaciones. */
export interface QuotationClientStatement {
	clientName: string;
	sales: QuotationClientSale[];
	quotations: Quotation[];
	billed: number;
	paid: number;
	balance: number;
}
