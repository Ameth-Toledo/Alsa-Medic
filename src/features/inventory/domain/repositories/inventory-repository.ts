import type { InventoryMovement } from "../models/inventory-movement";
import type { InventoryMovementInput } from "../models/inventory-movement-input";
import type { InventoryProduct } from "../models/inventory-product";
import type { InventoryProductInput } from "../models/inventory-product-input";

export interface InventoryRepository {
	getProducts(): Promise<InventoryProduct[]>;
	getMovements(): Promise<InventoryMovement[]>;
	/** `movementDate` fecha del movimiento de existencia inicial que la API genera si hay existencia. */
	createProduct(input: InventoryProductInput, movementDate: string): Promise<InventoryProduct>;
	/** Si cambia la existencia, la API registra el ajuste como un movimiento con `movementDate`. */
	updateProduct(id: string, input: InventoryProductInput, movementDate: string): Promise<InventoryProduct>;
	/** También elimina los movimientos del producto. */
	deleteProduct(id: string): Promise<void>;
	/** Devuelve el producto con su existencia ya actualizada. */
	registerMovement(productId: string, input: InventoryMovementInput): Promise<InventoryProduct>;
}
