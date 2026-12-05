import type { QuotationProduct } from "../../domain/models/quotation-product";
import type { QuotationProductsPort } from "../../domain/repositories/quotation-products-port";
import type { ProductsSource } from "../models/products-source";

export class QuotationProductsAdapter implements QuotationProductsPort {
	constructor(private readonly source: ProductsSource) {}

	getProducts(): QuotationProduct[] {
		return this.source
			.getProducts()
			.map(({ id, name, price }) => ({ id, name, price }));
	}
}
