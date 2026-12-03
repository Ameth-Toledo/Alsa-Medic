import type { ProductRecord } from "./product-record";

/** Acceso a los productos que entrega quien compone la app. */
export interface ProductsSource {
	getProducts(): ProductRecord[];
}
