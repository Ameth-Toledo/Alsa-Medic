import { roundMoney } from "../../../core/lib/round-money";
import { isSameEntity } from "../../../core/lib/is-same-entity";
import type { ClientFigures } from "./models/client-figures";
import type { Client } from "./models/client";
import type { ClientSale } from "./models/client-sale";

export function getClientFigures(
	client: Pick<Client, "id" | "name">,
	sales: ClientSale[],
): ClientFigures {
	const own = sales.filter((sale) =>
		isSameEntity(client, { id: sale.clientId, name: sale.clientName }),
	);

	return {
		saleCount: own.length,
		billed: roundMoney(own.reduce((total, sale) => total + sale.total, 0)),
		balance: roundMoney(own.reduce((total, sale) => total + sale.balance, 0)),
	};
}
