/** Categorías que `esquema_alsa_medic.sql` ya inserta al crearse; el resto se agrega. */
export const schemaCategories: Record<"ingreso" | "egreso", string[]> = {
	ingreso: ["Cobro de venta", "Anticipo", "Otros ingresos", "Crédito recibido"],
	egreso: [
		"Pago a proveedor",
		"Compra de inventario",
		"Nómina",
		"Renta",
		"Servicios",
		"Marketing",
		"Logística",
		"Otros egresos",
	],
};
