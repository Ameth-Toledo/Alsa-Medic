import { roundMoney } from "../../../core/lib/round-money";
import { normalizeText } from "../../../core/lib/text";
import type { Purchase } from "./models/purchase";
import type { Supplier } from "./models/supplier";
import type { SupplierForm } from "./models/supplier-form";
import type { SupplierFormErrors } from "./models/supplier-form-errors";
import type { SupplierPayment } from "./models/supplier-payment";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const rfcPattern = /^[A-ZÑ&]{3,4}\d{6}[A-Z0-9]{3}$/i;

export function validateSupplier(form: SupplierForm): SupplierFormErrors {
	const errors: SupplierFormErrors = {};
	if (!form.name.trim()) errors.name = "Escribe el nombre o razón social.";

	const email = form.email.trim();
	if (email && !emailPattern.test(email)) {
		errors.email = "Escribe un correo válido.";
	}

	const rfc = form.rfc.trim();
	if (rfc && !rfcPattern.test(rfc)) {
		errors.rfc = "El RFC no tiene un formato válido.";
	}

	return errors;
}

export function getPurchaseTotal(purchase: Purchase) {
	return roundMoney(purchase.subtotal + purchase.shipping + purchase.tax);
}

export function getSupplierBalance(
	supplierId: string,
	purchases: Purchase[],
	payments: SupplierPayment[],
) {
	const invested = roundMoney(
		purchases
			.filter((item) => item.supplierId === supplierId)
			.reduce((sum, item) => sum + getPurchaseTotal(item), 0),
	);
	const paid = roundMoney(
		payments
			.filter((item) => item.supplierId === supplierId)
			.reduce((sum, item) => sum + item.amount, 0),
	);

	return { invested, paid, balance: roundMoney(invested - paid) };
}

/** Suma solo lo que se debe: un saldo a favor no resta deuda con otros proveedores. */
export function getTotalPayable(balances: number[]) {
	return roundMoney(balances.reduce((sum, balance) => sum + Math.max(0, balance), 0));
}

export function filterSuppliers(suppliers: Supplier[], query: string) {
	const text = normalizeText(query);

	return suppliers.filter(
		(supplier) =>
			!text ||
			normalizeText(
				[
					supplier.name,
					supplier.contact,
					supplier.email,
					supplier.phone,
					supplier.rfc,
				].join(" "),
			).includes(text),
	);
}
