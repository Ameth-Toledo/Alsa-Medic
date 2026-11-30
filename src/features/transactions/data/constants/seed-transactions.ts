import type { Transaction } from "../../domain/models/transaction";
import type { TransactionType } from "../../domain/models/transaction-type";

function movement(
	number: number,
	date: string,
	type: TransactionType,
	amount: number,
	category: string,
	concept: string,
	automatic: boolean,
	projectId?: string,
): Transaction {
	return {
		id: `mov-${number}`,
		number,
		date,
		type,
		amount,
		category,
		concept,
		automatic,
		projectId,
	};
}

/** Datos ficticios, coherentes con las ventas y pagos de ejemplo. */
export const seedTransactions: Transaction[] = [
	movement(1, "2026-06-04", "Ingreso", 60000, "Crédito recibido", "Crédito de Financiera Ejemplo", true),
	movement(2, "2026-06-06", "Egreso", 15314, "Pago a proveedor", "Pago a Insumos Quirúrgicos Demo", true),
	movement(3, "2026-07-04", "Egreso", 5600, "Pago de crédito", "Mensualidad Financiera Ejemplo", true),
	movement(4, "2026-07-18", "Egreso", 10730, "Pago a proveedor", "Pago a Guantes y Curación Ejemplo", true),
	movement(5, "2026-08-25", "Ingreso", 38400, "Anticipo", "Anticipo de equipamiento", false),
	movement(6, "2026-08-28", "Egreso", 20000, "Pago a proveedor", "Pago a Equipos Hospitalarios Prueba", true),
	movement(7, "2026-08-30", "Egreso", 1850, "Logística", "Flete de entrega, dos viajes con maniobras de descarga", false, "pro-1"),
	movement(8, "2026-09-12", "Ingreso", 18500, "Otros ingresos", "Capacitación impartida", false),
	movement(9, "2026-09-24", "Ingreso", 12760, "Anticipo", "Anticipo de surtido", false, "pro-3"),
	movement(10, "2026-09-30", "Egreso", 14200, "Nómina", "Nómina de septiembre", false),
	movement(11, "2026-10-02", "Ingreso", 600, "Cobro de venta", "Abono VTA-0008", true),
	movement(12, "2026-10-10", "Ingreso", 2400, "Cobro de venta", "Cobro VTA-0009", true, "pro-1"),
	movement(13, "2026-11-03", "Egreso", 2300, "Servicios", "Honorarios de instructor externo", false, "pro-2"),
	movement(14, "2026-11-20", "Ingreso", 1843.25, "Otros ingresos", "Reembolso de flete cobrado de más", false),
	movement(15, "2026-11-25", "Egreso", 8000, "Pago a proveedor", "Pago a Distribuidora Médica Ficticia del Centro", true),
];
