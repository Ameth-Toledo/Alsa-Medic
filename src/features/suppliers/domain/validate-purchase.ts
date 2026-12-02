import { parseAmount } from "../../../core/lib/text";
import { getPurchaseFormTotals } from "./get-purchase-form-totals";
import type { PurchaseForm } from "./models/purchase-form";

/** Las claves de artículo son `concept-1`, `quantity-1`, `unitCost-1`. */
export function validatePurchase(form: PurchaseForm) {
	const errors: Record<string, string> = {};
	if (!form.date) errors.date = "Elige una fecha.";

	form.items.forEach((item) => {
		if (!item.concept.trim()) {
			errors[`concept-${item.key}`] = "Escribe el artículo o concepto.";
		}
		const quantity = parseAmount(item.quantity);
		if (!(quantity > 0)) {
			errors[`quantity-${item.key}`] = "Debe ser mayor a 0.";
		} else if (item.productId && !Number.isInteger(quantity)) {
			errors[`quantity-${item.key}`] = "Usa un número entero.";
		}
		if (!(parseAmount(item.unitCost) >= 0)) {
			errors[`unitCost-${item.key}`] = "Escribe un costo de 0 o más.";
		}
	});

	if (form.shipping.trim() && !(parseAmount(form.shipping) >= 0)) {
		errors.shipping = "El envío debe ser 0 o más.";
	}
	if (
		Object.keys(errors).length === 0 &&
		!(getPurchaseFormTotals(form).total > 0)
	) {
		errors.total = "El total debe ser mayor a 0.";
	}

	return errors;
}
