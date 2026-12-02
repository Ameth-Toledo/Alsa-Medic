export interface InventoryValueRepository {
	/** Σ costo × existencia. */
	getInventoryCost(): number;
}
