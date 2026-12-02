import type { Supplier } from "./supplier";
import type { SupplierBalance } from "./supplier-balance";
import type { SuppliersSummary } from "./suppliers-summary";

export interface SuppliersOverview {
	suppliers: Supplier[];
	/** Saldo de cada proveedor por id. */
	balances: Record<string, SupplierBalance>;
	summary: SuppliersSummary;
}
