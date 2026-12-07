import type { SupplierRepository } from "../repositories/supplier-repository";

export class DeleteSupplierUseCase {
	constructor(private readonly suppliers: SupplierRepository) {}

	/** La API rechaza eliminar un proveedor con compras o pagos, para no alterar Bancos. */
	execute(supplierId: string): Promise<void> {
		return this.suppliers.deleteSupplier(supplierId);
	}
}
