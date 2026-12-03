import type { ChangePasswordErrors } from "./models/change-password-errors";
import type { ChangePasswordForm } from "./models/change-password-form";

export const MIN_PASSWORD_LENGTH = 8;

/** Al menos 8 caracteres, con letras y números, e igual en la confirmación. */
export function validateNewPassword(form: ChangePasswordForm): ChangePasswordErrors {
	const errors: ChangePasswordErrors = {};
	const { password } = form;

	if (password.length < MIN_PASSWORD_LENGTH) {
		errors.password = `Usa al menos ${MIN_PASSWORD_LENGTH} caracteres.`;
	} else if (!/[a-zA-ZñÑ]/.test(password) || !/\d/.test(password)) {
		errors.password = "Combina letras y números.";
	}
	if (!form.confirmation) errors.confirmation = "Repite la contraseña.";
	else if (form.confirmation !== password) errors.confirmation = "Las contraseñas no coinciden.";

	return errors;
}
