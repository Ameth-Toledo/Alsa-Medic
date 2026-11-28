import type { Supplier } from "../models/supplier";
import type { SupplierRepository } from "../repositories/supplier-repository";

export class GetSuppliersUseCase {
	constructor(private readonly repository: SupplierRepository) {}

	execute(): Supplier[] {
		return [...this.repository.getSuppliers()].sort((a, b) =>
			a.name.localeCompare(b.name, "es"),
		);
	}
}
