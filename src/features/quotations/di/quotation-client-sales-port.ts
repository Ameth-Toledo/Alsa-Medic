import { saleRepository } from "../../sales/di/sale-repository";
import { getSaleBalanceUseCase } from "../../sales/di/sale-use-cases";
import { QuotationClientSalesAdapter } from "../data/repositories/quotation-client-sales-adapter";
import type { QuotationClientSalesPort } from "../domain/repositories/quotation-client-sales-port";

export const quotationClientSalesPort: QuotationClientSalesPort = new QuotationClientSalesAdapter(
	saleRepository,
	(sale) => getSaleBalanceUseCase.execute(sale as Parameters<typeof getSaleBalanceUseCase.execute>[0]),
);
