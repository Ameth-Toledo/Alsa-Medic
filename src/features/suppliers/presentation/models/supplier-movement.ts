import type { Purchase } from "../../domain/models/purchase";
import type { SupplierPayment } from "../../domain/models/supplier-payment";

export type SupplierMovement =
	| { kind: "purchase"; record: Purchase }
	| { kind: "payment"; record: SupplierPayment };
