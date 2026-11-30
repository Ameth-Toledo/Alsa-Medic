import type { Supplier } from "../models/supplier";
import type { SupplierForm } from "../models/supplier-form";
import type { SupplierRepository } from "../repositories/supplier-repository";

export class SaveSupplierUseCase {
	constructor(private readonly repository: SupplierRepository) {}

	/** Recibe un formulario ya validado; crea o actualiza el proveedor. */
	execute(form: SupplierForm, current?: Supplier): Supplier {
		const nextNumber =
			Math.max(0, ...this.repository.getSuppliers().map((item) => item.number)) +
			1;

		const supplier: Supplier = {
			id: current?.id ?? `prv-${nextNumber}`,
			number: current?.number ?? nextNumber,
			name: form.name.trim(),
			contact: form.contact.trim() || undefined,
			phone: form.phone.trim() || undefined,
			email: form.email.trim() || undefined,
			rfc: form.rfc.trim().toUpperCase() || undefined,
			address: form.address.trim() || undefined,
			notes: form.notes.trim() || undefined,
		};

		this.repository.saveSupplier(supplier);
		return supplier;
	}
}
