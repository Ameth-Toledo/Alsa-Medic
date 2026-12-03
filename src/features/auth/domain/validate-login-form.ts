import type { LoginForm } from "./models/login-form";
import type { LoginFormErrors } from "./models/login-form-errors";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateLoginForm(form: LoginForm): LoginFormErrors {
	const errors: LoginFormErrors = {};
	if (!form.email.trim()) errors.email = "Escribe tu correo.";
	else if (!emailPattern.test(form.email.trim())) errors.email = "Escribe un correo válido.";
	if (!form.password) errors.password = "Escribe tu contraseña.";
	return errors;
}
