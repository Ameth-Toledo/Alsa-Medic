import type { Sale } from "./models/sale";
import type { SaleStatus } from "./models/sale-status";

export function roundMoney(value: number) {
	return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function getSaleCredit(sale: Sale) {
	return roundMoney((sale.creditNotes ?? []).reduce((total, note) => total + note.amount, 0));
}

export function getSaleBalance(sale: Sale) {
	return roundMoney(Math.max(0, sale.total - sale.paid - getSaleCredit(sale)));
}

export function getSaleStatus(sale: Sale): SaleStatus {
	if (getSaleBalance(sale) === 0) return "Pagada";
	if (sale.paid <= 0 && getSaleCredit(sale) <= 0) return "Pendiente";
	return "Parcial";
}

export function getSaleProgress(sale: Sale) {
	if (sale.total <= 0) return 0;
	const applied = sale.paid + getSaleCredit(sale);
	return Math.min(100, Math.round((applied / sale.total) * 100));
}

export function getClientBalance(sales: Sale[], client: string) {
	return roundMoney(
		sales
			.filter((sale) => sale.client === client)
			.reduce((total, sale) => total + getSaleBalance(sale), 0),
	);
}
