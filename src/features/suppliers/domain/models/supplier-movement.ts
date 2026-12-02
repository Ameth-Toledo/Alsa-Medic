import type { Purchase } from "./purchase";
import type { SupplierPayment } from "./supplier-payment";

export type SupplierMovement = (
	| { kind: "purchase"; record: Purchase }
	| { kind: "payment"; record: SupplierPayment }
) & {
	/** Una compra no se elimina si lo pagado quedaría por encima de lo comprado. */
	canDelete: boolean;
};
