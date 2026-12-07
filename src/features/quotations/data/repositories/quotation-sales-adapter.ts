import type { QuotationSalesPort } from "../../domain/repositories/quotation-sales-port";

interface SaleConverter {
	createSaleFromQuotation(quotationId: string, date: string): Promise<{ folio: string }>;
}

export class QuotationSalesAdapter implements QuotationSalesPort {
	constructor(private readonly sales: SaleConverter) {}

	convertQuotation(quotationId: string, date: string): Promise<{ folio: string }> {
		return this.sales.createSaleFromQuotation(quotationId, date);
	}
}
