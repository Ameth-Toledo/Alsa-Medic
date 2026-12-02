import { parseAmount } from "../../../core/lib/text";
import type { InventoryMovementForm } from "./models/inventory-movement-form";
import type { InventoryMovementFormErrors } from "./models/inventory-movement-form-errors";
import type { InventoryProduct } from "./models/inventory-product";

export function validateInventoryMovement(
	form: InventoryMovementForm,
	product: InventoryProduct,
): InventoryMovementFormErrors {
	const errors: InventoryMovementFormErrors = {};
	const quantity = parseAmount(form.quantity);

	if (!Number.isFinite(quantity) || quantity <= 0) {
		errors.quantity = "Escribe una cantidad mayor a cero.";
	} else if (!Number.isInteger(quantity)) {
		errors.quantity = "La cantidad debe ser un número entero.";
	} else if (form.type === "Salida" && quantity > product.stock) {
		errors.quantity = `Solo hay ${product.stock} ${product.unit} disponibles.`;
	}

	if (!form.date) errors.date = "Selecciona la fecha del movimiento.";

	return errors;
}
