import type { InventoryMovement } from "../models/inventory-movement";
import type { InventoryProduct } from "../models/inventory-product";

export interface InventoryRepository {
	getProducts(): InventoryProduct[];
	saveProduct(product: InventoryProduct): void;
	deleteProduct(productId: string): void;
	getMovements(): InventoryMovement[];
	saveMovement(movement: InventoryMovement): void;
	deleteMovementsForProduct(productId: string): void;
}
