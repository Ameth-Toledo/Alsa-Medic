import { normalizeText, parseAmount } from "../../../core/lib/text";
import type { InventoryProductForm } from "./models/inventory-product-form";
import type { InventoryProductFormErrors } from "./models/inventory-product-form-errors";
import type { InventoryProduct } from "./models/inventory-product";

function readAmount(value: string) {
	const amount = parseAmount(value);
	return Number.isFinite(amount) ? amount : null;
}

export function validateInventoryProduct(
	form: InventoryProductForm,
	products: InventoryProduct[],
	currentId?: string,
): InventoryProductFormErrors {
	const errors: InventoryProductFormErrors = {};
	const sku = form.sku.trim();

	if (!form.name.trim()) errors.name = "Escribe el nombre del producto.";

	if (
		sku &&
		products.some(
			(product) =>
				product.id !== currentId &&
				normalizeText(product.sku ?? "") === normalizeText(sku),
		)
	) {
		errors.sku = "Ya existe un producto con ese SKU.";
	}

	const stock = readAmount(form.stock);
	if (stock === null || stock < 0 || !Number.isInteger(stock)) {
		errors.stock = "Escribe una existencia válida.";
	}

	const minimumStock = readAmount(form.minimumStock);
	if (
		minimumStock === null ||
		minimumStock < 0 ||
		!Number.isInteger(minimumStock)
	) {
		errors.minimumStock = "Escribe un stock mínimo válido.";
	}

	const cost = readAmount(form.cost);
	if (cost === null || cost < 0) {
		errors.cost = "Escribe un costo válido.";
	}

	const price = readAmount(form.price);
	if (price === null || price < 0) {
		errors.price = "Escribe un precio válido.";
	}

	return errors;
}
