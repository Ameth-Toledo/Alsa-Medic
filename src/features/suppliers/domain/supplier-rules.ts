import { formatAmount } from "../../../core/lib/format-amount";
import { roundMoney } from "../../../core/lib/round-money";
import { normalizeText, parseAmount } from "../../../core/lib/text";
import type { Purchase } from "./models/purchase";
import type { PaymentForm } from "./models/payment-form";
import type { PurchaseForm } from "./models/purchase-form";
import type { Supplier } from "./models/supplier";
import type { SupplierForm } from "./models/supplier-form";
import type { SupplierFormErrors } from "./models/supplier-form-errors";
import type { SupplierPayment } from "./models/supplier-payment";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const rfcPattern = /^[A-ZÑ&]{3,4}\d{6}[A-Z0-9]{3}$/i;

export function formatSupplierCode(number: number) {
	return `PRV-${String(number).padStart(3, "0")}`;
}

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

export const TAX_RATE = 0.16;

export function getPurchaseFormTotals(form: PurchaseForm) {
	const subtotal = roundMoney(
		form.items.reduce(
			(sum, item) =>
				sum +
				(parseAmount(item.quantity) || 0) * (parseAmount(item.unitCost) || 0),
			0,
		),
	);
	const shipping = roundMoney(parseAmount(form.shipping) || 0);
	const tax = form.includesTax ? roundMoney(subtotal * TAX_RATE) : 0;

	return { subtotal, shipping, tax, total: roundMoney(subtotal + shipping + tax) };
}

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

export function validatePayment(form: PaymentForm, balance: number) {
	const errors: Partial<Record<keyof PaymentForm, string>> = {};
	const amount = parseAmount(form.amount);

	if (!(amount > 0)) {
		errors.amount = "El monto debe ser mayor a 0.";
	} else if (roundMoney(amount) > balance) {
		errors.amount = `No puede ser mayor al saldo (${formatAmount(balance)}).`;
	}
	if (!form.date) errors.date = "Elige una fecha.";

	return errors;
}
