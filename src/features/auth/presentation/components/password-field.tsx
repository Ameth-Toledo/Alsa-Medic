import { Eye, EyeOff } from "lucide-react";
import type { PasswordFieldProps } from "../models/password-field-props";
import { usePasswordVisibility } from "../viewmodels/use-password-visibility";
import { authErrorClass, authInputClass, authLabelClass } from "../models/auth-styles";

export default function PasswordField({
	id,
	label,
	value,
	error,
	autoComplete,
	onChange,
}: PasswordFieldProps) {
	const { visible, toggle } = usePasswordVisibility();

	return (
		<div className="space-y-1.5">
			<label htmlFor={id} className={authLabelClass}>
				{label}
			</label>
			<div className="relative">
				<input
					id={id}
					type={visible ? "text" : "password"}
					value={value}
					autoComplete={autoComplete}
					aria-invalid={Boolean(error)}
					aria-describedby={error ? `${id}-error` : undefined}
					onChange={(event) => onChange(event.target.value)}
					className={`${authInputClass} pr-11`}
				/>
				<button
					type="button"
					onClick={toggle}
					aria-label={visible ? "Ocultar contraseña" : "Mostrar contraseña"}
					aria-pressed={visible}
					className="absolute inset-y-0 right-1 my-auto inline-flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
				>
					{visible ? <EyeOff aria-hidden="true" className="size-4" /> : <Eye aria-hidden="true" className="size-4" />}
				</button>
			</div>
			{error && (
				<p id={`${id}-error`} className={authErrorClass}>
					{error}
				</p>
			)}
		</div>
	);
}
