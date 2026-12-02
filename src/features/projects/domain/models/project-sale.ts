/** Lo que Proyectos necesita saber de una venta. */
export interface ProjectSale {
	folio: string;
	date: string;
	client: string;
	projectName?: string;
	total: number;
	paid: number;
	balance: number;
}
