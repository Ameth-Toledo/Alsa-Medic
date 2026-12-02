import type { SupplierMovement } from "../../domain/models/supplier-movement";

export interface SupplierMovementConfirmProps {
	movement: SupplierMovement;
	onCancel: () => void;
	onConfirm: () => void;
}
