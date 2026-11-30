import type { SaleIncomeMovement } from "../models/sale-income-movement";

export interface SalePaymentIncomeRepository {
	getIncomes(): SaleIncomeMovement[];
	saveIncome(income: SaleIncomeMovement): void;
	deleteBySaleFolio(folio: string): void;
}
