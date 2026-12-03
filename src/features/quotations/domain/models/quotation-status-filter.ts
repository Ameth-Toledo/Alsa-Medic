export const quotationStatusFilters = [
	"Todas",
	"Borrador",
	"Enviadas",
	"Aceptadas",
	"Rechazadas",
] as const;

export type QuotationStatusFilter = (typeof quotationStatusFilters)[number];
