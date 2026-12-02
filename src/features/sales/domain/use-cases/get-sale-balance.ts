import type { Sale } from "../models/sale";
import { getSaleBalance } from "../sale-status-rules";

export class GetSaleBalanceUseCase {
	execute(sale: Sale) {
		return getSaleBalance(sale);
	}
}
