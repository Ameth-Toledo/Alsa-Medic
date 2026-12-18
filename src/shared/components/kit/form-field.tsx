import type { FieldWrapperProps } from "./types/field-wrapper-props";
import type { SelectFieldProps } from "./types/select-field-props";
import type { TextAreaFieldProps } from "./types/text-area-field-props";
import type { TextFieldProps } from "./types/text-field-props";

const controlStyles =
	"w-full rounded-lg border bg-background px-3 text-xs text-foreground outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:bg-muted";

function borderFor(error?: string) {
	return error ? "border-red-500" : "border-border";
}

function Field({
	label,
	error,
	wide,
	children,
}: FieldWrapperProps) {
	return (
		<div className={`min-w-0 space-y-1 ${wide ? "@sm:col-span-2" : ""}`}>
			<label className="block space-y-1">
				<span className="text-xs text-muted-foreground">{label}</span>
				{children}
			</label>
			{error && (
				<p role="alert" className="text-[11px] text-red-600 dark:text-red-400">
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
				className={`${controlStyles} ${borderFor(error)} h-9`}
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
				className={`${controlStyles} ${borderFor(error)} h-9`}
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
				className={`${controlStyles} ${borderFor(error)} py-2`}
			/>
		</Field>
	);
}
