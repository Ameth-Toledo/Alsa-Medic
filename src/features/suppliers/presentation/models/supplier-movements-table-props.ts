import type { SupplierMovement } from "./supplier-movement";

export interface SupplierMovementsTableProps {
	movements: SupplierMovement[];
	onDelete: (movement: SupplierMovement) => void;
}
