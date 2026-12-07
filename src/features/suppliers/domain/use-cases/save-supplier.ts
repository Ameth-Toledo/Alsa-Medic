import type { Supplier } from "../models/supplier";
import type { SupplierForm } from "../models/supplier-form";
import type { SupplierInput } from "../models/supplier-input";
import type { SupplierRepository } from "../repositories/supplier-repository";

export function buildSupplierInput(form: SupplierForm): SupplierInput {
	return {
		name: form.name.trim(),
		contact: form.contact.trim() || undefined,
		phone: form.phone.trim() || undefined,
		email: form.email.trim() || undefined,
		rfc: form.rfc.trim().toUpperCase() || undefined,
		address: form.address.trim() || undefined,
		notes: form.notes.trim() || undefined,
	};
}

export class SaveSupplierUseCase {
	constructor(private readonly repository: SupplierRepository) {}

	/** Recibe un formulario ya validado; crea o actualiza el proveedor (número y código los asigna la API). */
	execute(form: SupplierForm, current?: Supplier): Promise<Supplier> {
		const input = buildSupplierInput(form);

		return current ? this.repository.updateSupplier(current.id, input) : this.repository.createSupplier(input);
	}
}
