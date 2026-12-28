import { fieldStyles } from "./styles";
import type { FieldWrapperProps } from "./types/field-wrapper-props";
import type { SelectFieldProps } from "./types/select-field-props";
import type { TextAreaFieldProps } from "./types/text-area-field-props";
import type { TextFieldProps } from "./types/text-field-props";

function Field({
	label,
	error,
	wide,
	children,
}: FieldWrapperProps) {
	return (
		<div className={`min-w-0 space-y-1 ${wide ? "@sm:col-span-2" : ""}`}>
			<label className="block space-y-1">
				<span className={fieldStyles.label}>{label}</span>
				{children}
			</label>
			{error && (
				<p role="alert" className={fieldStyles.error}>
					{error}
				</p>
			)}
		</div>
	);
}

export function TextField({
	label,
	error,
	wide,
	...props
}: TextFieldProps) {
	return (
		<Field label={label} error={error} wide={wide}>
			<input
				{...props}
				aria-invalid={Boolean(error)}
				className={fieldStyles.control}
			/>
		</Field>
	);
}

export function SelectField({
	label,
	error,
	wide,
	children,
	...props
}: SelectFieldProps) {
	return (
		<Field label={label} error={error} wide={wide}>
			<select
				{...props}
				aria-invalid={Boolean(error)}
				className={fieldStyles.control}
			>
				{children}
			</select>
		</Field>
	);
}

export function TextAreaField({
	label,
	error,
	wide,
	...props
}: TextAreaFieldProps) {
	return (
		<Field label={label} error={error} wide={wide}>
			<textarea
				rows={3}
				{...props}
				aria-invalid={Boolean(error)}
				className={`${fieldStyles.control} ${fieldStyles.area}`}
			/>
		</Field>
	);
}
