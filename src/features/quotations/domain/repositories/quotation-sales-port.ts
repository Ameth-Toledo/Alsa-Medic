/** Puerto hacia Ventas; Cotizaciones no conoce el módulo que las guarda. */
export interface QuotationSalesPort {
	/** La API crea la venta con los renglones y el IVA de la cotización y la marca como convertida, en una sola operación. */
	convertQuotation(quotationId: string, date: string): Promise<{ folio: string }>;
}
