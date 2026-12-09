import type { Sale } from "../../../../features/sales/domain/models/sale";
import type { SaleIncomeMovement } from "../../../../features/sales/domain/models/sale-income-movement";

export interface MappedSales {
	sales: Sale[];
	incomes: SaleIncomeMovement[];
}
