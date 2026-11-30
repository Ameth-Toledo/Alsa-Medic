import type { Supplier } from "../../domain/models/supplier";
import type { SupplierForm } from "../../domain/models/supplier-form";

export interface SupplierModalProps {
	supplier?: Supplier;
	onClose: () => void;
	onSave: (form: SupplierForm, current?: Supplier) => void;
}
