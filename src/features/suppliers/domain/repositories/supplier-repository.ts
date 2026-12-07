import type { Supplier } from "../models/supplier";
import type { SupplierInput } from "../models/supplier-input";

export interface SupplierRepository {
	getSuppliers(): Promise<Supplier[]>;
	/** `undefined` si el proveedor no existe. */
	getSupplier(id: string): Promise<Supplier | undefined>;
	createSupplier(input: SupplierInput): Promise<Supplier>;
	updateSupplier(id: string, input: SupplierInput): Promise<Supplier>;
	/** La API lo rechaza si el proveedor tiene compras o pagos. */
	deleteSupplier(id: string): Promise<void>;
}
