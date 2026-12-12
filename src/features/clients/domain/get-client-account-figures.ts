import { roundMoney } from "../../../core/lib/round-money";
import type { ClientAccountFigures } from "./models/client-account-figures";
import type { ClientAccountSale } from "./models/client-account-sale";

export function getClientAccountFigures(sales: ClientAccountSale[]): ClientAccountFigures {
	const sum = (pick: (sale: ClientAccountSale) => number) =>
		roundMoney(sales.reduce((total, sale) => total + pick(sale), 0));
	const billed = sum((sale) => sale.total);
	const paid = sum((sale) => sale.paid);
	const credited = sum((sale) => sale.credited);

	return {
		saleCount: sales.length,
		billed,
		paid,
		credited,
		balance: sum((sale) => sale.balance),
		progress: billed > 0 ? Math.min(100, Math.round(((paid + credited) / billed) * 100)) : 0,
	};
}
