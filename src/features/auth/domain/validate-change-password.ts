import type { ChangePasswordErrors, ChangePasswordForm } from "./models/change-password-form";

export const MIN_PASSWORD_LENGTH = 8;
export const MAX_PASSWORD_LENGTH = 128;

export function validateChangePassword(form: ChangePasswordForm): ChangePasswordErrors {
	const errors: ChangePasswordErrors = {};

	if (!form.currentPassword) errors.currentPassword = "Escribe tu contraseña actual.";

	if (form.newPassword.length < MIN_PASSWORD_LENGTH) {
		errors.newPassword = `La nueva contraseña debe tener al menos ${MIN_PASSWORD_LENGTH} caracteres.`;
	} else if (form.newPassword.length > MAX_PASSWORD_LENGTH) {
		errors.newPassword = `La nueva contraseña no puede pasar de ${MAX_PASSWORD_LENGTH} caracteres.`;
	} else if (form.newPassword === form.currentPassword) {
		errors.newPassword = "La nueva contraseña debe ser distinta a la actual.";
	}

	if (!errors.newPassword && form.confirmPassword !== form.newPassword) {
		errors.confirmPassword = "Las contraseñas no coinciden.";
	}

	return errors;
}
