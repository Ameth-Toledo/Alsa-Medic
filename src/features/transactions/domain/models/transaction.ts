export const incomeCategories = [
	"Cobro de venta",
	"Anticipo",
	"Otros ingresos",
] as const;

export const expenseCategories = [
	"Pago a proveedor",
	"Compra de inventario",
	"Nómina",
	"Renta",
	"Servicios",
	"Marketing",
	"Logística",
	"Otros egresos",
] as const;

/** Categorías que solo genera el sistema. */
export const creditIncomeCategory = "Crédito recibido";
export const creditPaymentCategory = "Pago de crédito";

export type TransactionType = "Ingreso" | "Egreso";

export interface Transaction {
	id: string;
	number: number;
	date: string;
	type: TransactionType;
	amount: number;
	category: string;
	concept: string;
	/** Generado por otro módulo: no se edita ni elimina a mano. */
	automatic: boolean;
	projectId?: string;
}
