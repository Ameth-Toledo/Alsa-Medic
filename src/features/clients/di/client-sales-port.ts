import { saleRepository } from "../../sales/di/sale-repository";
import { getSaleBalanceUseCase } from "../../sales/di/sale-use-cases";
import { ClientSalesAdapter } from "../data/repositories/client-sales-adapter";
import type { ClientSalesPort } from "../domain/repositories/client-sales-port";

export const clientSalesPort: ClientSalesPort = new ClientSalesAdapter(
	saleRepository,
	(sale) => getSaleBalanceUseCase.execute(sale),
);
