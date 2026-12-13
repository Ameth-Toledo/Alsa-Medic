import type { ClientAccountSale } from "./models/client-account-sale";

export function getPendingSales(sales: ClientAccountSale[]) {
	return sales
		.filter((sale) => sale.balance > 0)
		.sort((left, right) => left.date.localeCompare(right.date) || left.folio.localeCompare(right.folio));
}
