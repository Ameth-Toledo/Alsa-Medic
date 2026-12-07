import type { QuotationClient } from "../models/quotation-client";

/** Puerto hacia los clientes registrados; Cotizaciones no conoce el módulo que los guarda. */
export interface QuotationClientsPort {
	getClients(): Promise<QuotationClient[]>;
}
