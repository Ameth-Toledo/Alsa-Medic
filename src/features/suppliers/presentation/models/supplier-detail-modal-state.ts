import type { SupplierMovement } from "./supplier-movement";

export type SupplierDetailModalState =
	| { kind: "edit" | "delete" | "purchase" | "payment" }
	| { kind: "delete-movement"; movement: SupplierMovement }
	| null;
