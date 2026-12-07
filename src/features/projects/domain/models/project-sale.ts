/** Lo que Proyectos necesita saber de una venta. */
export interface ProjectSale {
	folio: string;
	date: string;
	client: string;
	projectId?: string;
	projectName?: string;
	total: number;
	paid: number;
	balance: number;
}
