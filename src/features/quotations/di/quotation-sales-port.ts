import { saleRepository } from "../../sales/di/sale-repository";
import { QuotationSalesAdapter } from "../data/repositories/quotation-sales-adapter";
import type { QuotationSalesPort } from "../domain/repositories/quotation-sales-port";

export const quotationSalesPort: QuotationSalesPort = new QuotationSalesAdapter(saleRepository);
