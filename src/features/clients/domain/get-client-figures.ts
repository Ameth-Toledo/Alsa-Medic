import { roundMoney } from "../../../core/lib/round-money";
import { isSameName } from "../../../core/lib/text";
import type { ClientFigures } from "./models/client-figures";
import type { ClientSale } from "./models/client-sale";

export function getClientFigures(clientName: string, sales: ClientSale[]): ClientFigures {
	const own = sales.filter((sale) => isSameName(clientName, sale.clientName));

	return {
		saleCount: own.length,
		billed: roundMoney(own.reduce((total, sale) => total + sale.total, 0)),
		balance: roundMoney(own.reduce((total, sale) => total + sale.balance, 0)),
	};
}
