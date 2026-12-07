import type { QuotationClientSale } from "../models/quotation-client-sale";

/** Puerto hacia las ventas de un cliente; Cotizaciones no conoce el módulo de Ventas. */
export interface QuotationClientSalesPort {
	getSalesByClient(clientName: string, clientId?: string): Promise<QuotationClientSale[]>;
}
