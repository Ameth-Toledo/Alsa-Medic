import type { Supplier } from "./supplier";

/** Datos de un proveedor sin lo que asigna el servidor (id y número). */
export type SupplierInput = Omit<Supplier, "id" | "number">;
