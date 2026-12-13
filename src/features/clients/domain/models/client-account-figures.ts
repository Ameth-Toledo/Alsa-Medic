export interface ClientAccountFigures {
	saleCount: number;
	billed: number;
	paid: number;
	credited: number;
	balance: number;
	/** Porcentaje cobrado de lo facturado, de 0 a 100. */
	progress: number;
}
