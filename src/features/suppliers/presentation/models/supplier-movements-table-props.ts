import type { SupplierMovement } from "../../domain/models/supplier-movement";

export interface SupplierMovementsTableProps {
	movements: SupplierMovement[];
	onDelete: (movement: SupplierMovement) => void;
}
