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
