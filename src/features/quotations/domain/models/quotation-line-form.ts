/** Un renglón del formulario; los números viajan como texto hasta validarse. */
export interface QuotationLineForm {
	key: number;
	/** `manual` o el id de un producto del inventario. */
	productId: string;
	description: string;
	quantity: string;
	unitPrice: string;
}
