import type { Supplier } from "../../domain/models/supplier";

/** `null` cerrada; sin `supplier` es un alta. */
export type SupplierModalState = { supplier?: Supplier } | null;
