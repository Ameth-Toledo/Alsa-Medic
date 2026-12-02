/** Lo que Proyectos necesita saber de un movimiento de dinero. */
export interface ProjectMovement {
	id: string;
	number: number;
	date: string;
	type: "Ingreso" | "Egreso";
	amount: number;
	concept: string;
	category: string;
	automatic: boolean;
	projectId?: string;
	/** Movimientos de ventas solo traen el nombre del proyecto. */
	projectName?: string;
}
