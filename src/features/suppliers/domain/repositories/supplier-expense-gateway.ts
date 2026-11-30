import type { SupplierExpense } from "../models/supplier-expense";

/** Puerto hacia el libro de movimientos; Proveedores no conoce cómo se guarda. */
export interface SupplierExpenseGateway {
	/** Devuelve el id del egreso creado. */
	registerExpense(expense: SupplierExpense): string;
	removeExpense(id: string): void;
}
