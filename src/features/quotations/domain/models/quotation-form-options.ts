import type { QuotationClient } from "./quotation-client";
import type { QuotationProduct } from "./quotation-product";

export interface QuotationFormOptions {
	clients: QuotationClient[];
	products: QuotationProduct[];
}
