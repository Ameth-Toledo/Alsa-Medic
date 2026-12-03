import { inventoryRepository } from "../../inventory/di/inventory-repository";
import { QuotationProductsAdapter } from "../data/repositories/quotation-products-adapter";
import type { QuotationProductsPort } from "../domain/repositories/quotation-products-port";

export const quotationProductsPort: QuotationProductsPort = new QuotationProductsAdapter(
	inventoryRepository,
);
