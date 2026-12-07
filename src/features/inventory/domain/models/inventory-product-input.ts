import type { InventoryProduct } from "./inventory-product";

/** Datos de un producto sin lo que asigna el servidor (id, número, fecha de alta). */
export type InventoryProductInput = Omit<InventoryProduct, "id" | "number" | "createdAt">;
