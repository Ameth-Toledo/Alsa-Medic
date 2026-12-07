import type { Supplier } from "../../domain/models/supplier";
import type { SupplierForm } from "../../domain/models/supplier-form";

/** Lo que necesita el formulario, sin importar quién lo pinte. */
export interface SupplierFormOptions {
	/** Proveedor que se edita; sin él es un alta. */
	supplier?: Supplier;
	onClose: () => void;
	/** Debe lanzar si no se pudo guardar; el formulario muestra el motivo y se queda abierto. */
	onSave: (form: SupplierForm, current?: Supplier) => Promise<void>;
}
