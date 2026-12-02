import { saleRepository } from "../../sales/di/sale-repository";
import { getSaleBalanceUseCase } from "../../sales/di/sale-use-cases";
import { ProjectSalesAdapter } from "../data/repositories/project-sales-adapter";
import type { ProjectSalesPort } from "../domain/repositories/project-sales-port";

export const projectSalesPort: ProjectSalesPort = new ProjectSalesAdapter(
	saleRepository,
	(sale) => getSaleBalanceUseCase.execute(sale),
);
