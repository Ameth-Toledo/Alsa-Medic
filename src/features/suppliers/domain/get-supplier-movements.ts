import { canDeletePurchase } from "./can-delete-purchase";
import type { Purchase } from "./models/purchase";
import type { SupplierMovement } from "./models/supplier-movement";
import type { SupplierPayment } from "./models/supplier-payment";

/** Compras y pagos de un proveedor en una sola lista, del más reciente al más antiguo. */
export function getSupplierMovements(
	purchases: Purchase[],
	payments: SupplierPayment[],
): SupplierMovement[] {
	return [
		...payments.map((record) => ({ kind: "payment" as const, record, canDelete: true })),
		...purchases.map((record) => ({
			kind: "purchase" as const,
			record,
			canDelete: canDeletePurchase(record, purchases, payments),
		})),
	].sort((a, b) => b.record.date.localeCompare(a.record.date));
}
