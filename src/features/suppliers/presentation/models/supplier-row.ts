import type { Supplier } from "../../domain/models/supplier";
import type { SupplierBalance } from "../../domain/models/supplier-balance";

/** Fila ya calculada que la tabla solo tiene que pintar. */
export interface SupplierRow extends SupplierBalance {
	supplier: Supplier;
	initials: string;
}
