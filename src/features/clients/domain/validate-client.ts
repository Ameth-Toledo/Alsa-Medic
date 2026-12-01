import type { ClientForm } from "./models/client-form";
import type { ClientFormErrors } from "./models/client-form-errors";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const rfcPattern = /^[A-ZÑ&]{3,4}\d{6}[A-Z0-9]{3}$/i;

export function validateClient(form: ClientForm): ClientFormErrors {
	const errors: ClientFormErrors = {};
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
