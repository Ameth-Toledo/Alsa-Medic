import type { InventoryProduct } from "../../domain/models/inventory-product";
import type { InventoryRepository } from "../../domain/repositories/inventory-repository";

interface ProductsSource {
	getProducts(): Promise<{ id: string; name: string; cost: number }[]>;
}

/** Los artículos comprables son los productos del inventario; su costo es el costo unitario sugerido. */
export class SupplierInventoryAdapter implements InventoryRepository {
	constructor(private readonly source: ProductsSource) {}

	async getProducts(): Promise<InventoryProduct[]> {
		return (await this.source.getProducts()).map(({ id, name, cost }) => ({ id, name, unitCost: cost }));
	}
}
