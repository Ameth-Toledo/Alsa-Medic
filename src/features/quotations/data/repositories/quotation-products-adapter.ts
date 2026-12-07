import type { QuotationProduct } from "../../domain/models/quotation-product";
import type { QuotationProductsPort } from "../../domain/repositories/quotation-products-port";

interface ProductsSource {
	getProducts(): Promise<{ id: string; name: string; price: number }[]>;
}

export class QuotationProductsAdapter implements QuotationProductsPort {
	constructor(private readonly source: ProductsSource) {}

	async getProducts(): Promise<QuotationProduct[]> {
		return (await this.source.getProducts()).map(({ id, name, price }) => ({ id, name, price }));
	}
}
