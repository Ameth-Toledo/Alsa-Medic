import type { SupplierForm } from "./models/supplier-form";
import type { SupplierFormErrors } from "./models/supplier-form-errors";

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
