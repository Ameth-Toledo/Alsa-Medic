export interface FinancialOverview {
	banks: number;
	receivables: number;
	payables: number;
	credits: number;
	inventory: number;
	investedHistorical: number;
	clientsCount: number;
	suppliersCount: number;
	/** Bancos + por cobrar − por pagar − créditos. */
	projectedAvailable: number;
	/** Disponible proyectado + inventario. */
	patrimony: number;
	/** Patrimonio − invertido histórico. */
	utilities: number;
}
