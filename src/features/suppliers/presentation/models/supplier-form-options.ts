import type { Supplier } from "../../domain/models/supplier";
import type { SupplierForm } from "../../domain/models/supplier-form";

/** Lo que necesita el formulario, sin importar quién lo pinte. */
export interface SupplierFormOptions {
	/** Proveedor que se edita; sin él es un alta. */
	supplier?: Supplier;
	onClose: () => void;
	onSave: (form: SupplierForm, current?: Supplier) => void;
}
