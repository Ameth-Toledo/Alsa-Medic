export const quotationStatuses = [
	"Borrador",
	"Enviada",
	"Aceptada",
	"Rechazada",
	"Convertida en venta",
] as const;

export type QuotationStatus = (typeof quotationStatuses)[number];
