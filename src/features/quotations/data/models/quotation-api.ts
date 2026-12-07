export interface QuotationLineApi {
	description: string;
	quantity: number;
	unit_price: number;
	product_id?: string | null;
}

export interface QuotationApi {
	id: string;
	folio: string;
	date: string;
	client_id?: string | null;
	client_name: string;
	validity_days: number;
	iva_rate: number;
	status: "Borrador" | "Enviada" | "Aceptada" | "Rechazada" | "Convertida en venta";
	notes?: string | null;
	sale_folio?: string | null;
	lines: QuotationLineApi[];
}
