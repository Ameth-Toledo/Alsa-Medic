export interface QuotationLine {
	description: string;
	quantity: number;
	unitPrice: number;
	/** Id del producto del inventario; vacío si se escribió a mano. */
	productId?: string;
}
