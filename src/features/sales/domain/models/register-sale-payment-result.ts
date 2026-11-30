import type { Sale } from "./sale";
import type { SaleIncomeMovement } from "./sale-income-movement";

export interface RegisterSalePaymentResult {
	sale: Sale;
	income: SaleIncomeMovement;
}
