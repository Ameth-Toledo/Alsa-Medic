/** Lo que Proyectos necesita saber de un movimiento de dinero. */
export interface ProjectMovement {
	number: number;
	date: string;
	type: "Ingreso" | "Egreso";
	amount: number;
	automatic: boolean;
	projectId?: string;
}
