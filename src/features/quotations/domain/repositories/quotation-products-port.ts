import type { QuotationProduct } from "../models/quotation-product";

/** Puerto hacia los productos del inventario. */
export interface QuotationProductsPort {
	getProducts(): Promise<QuotationProduct[]>;
}
