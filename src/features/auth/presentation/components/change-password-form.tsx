"use client";

import { MIN_PASSWORD_LENGTH } from "../../domain/validate-change-password";
import { useChangePassword } from "../viewmodels/use-change-password";
import PasswordField from "./password-field";
import { cardStyles } from "../../../../shared/components/kit/styles";

/** Cambio de contraseña del usuario con la sesión abierta. */
export default function ChangePasswordForm() {
	const { form, errors, message, changed, isBusy, updateForm, submit } = useChangePassword();

	return (
		<form
			onSubmit={submit}
			noValidate
			className={`${cardStyles.group} space-y-4`}
			aria-labelledby="change-password-title"
		>
			<div>
				<h2 id="change-password-title" className="text-sm font-semibold text-foreground">
					Cambiar contraseña
				</h2>
				<p className="mt-1 text-xs text-muted-foreground">
					Mínimo {MIN_PASSWORD_LENGTH} caracteres. Una frase fácil de escribir es tan segura como una con símbolos.
					Las sesiones abiertas en otros equipos siguen activas hasta que venzan.
				</p>
			</div>

			<div className="grid max-w-md gap-4">
				<PasswordField
					id="current-password"
					label="Contraseña actual"
					value={form.currentPassword}
					error={errors.currentPassword}
					autoComplete="current-password"
					onChange={(currentPassword) => updateForm({ currentPassword })}
				/>
				<PasswordField
					id="new-password"
					label="Contraseña nueva"
					value={form.newPassword}
					error={errors.newPassword}
					autoComplete="new-password"
					onChange={(newPassword) => updateForm({ newPassword })}
				/>
				<PasswordField
					id="confirm-password"
					label="Repite la contraseña nueva"
					value={form.confirmPassword}
					error={errors.confirmPassword}
					autoComplete="new-password"
					onChange={(confirmPassword) => updateForm({ confirmPassword })}
				/>
			</div>

			<div className="flex items-center justify-end gap-3">
				{message ? (
					<span role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">
						{message}
					</span>
				) : null}
				{changed ? (
					<span role="status" className="text-xs font-medium text-emerald-500">
						Contraseña actualizada
					</span>
				) : null}
				<button
					type="submit"
					disabled={isBusy}
					className="inline-flex min-h-10 items-center rounded-xl bg-foreground px-4 text-xs font-medium text-background outline-none transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-60"
				>
					Cambiar contraseña
				</button>
			</div>
		</form>
	);
}
