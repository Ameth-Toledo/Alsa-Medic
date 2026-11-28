import type { Supplier } from "../models/supplier";

export interface SupplierRepository {
	getSuppliers(): Supplier[];
	saveSupplier(supplier: Supplier): void;
	deleteSupplier(id: string): void;
}
