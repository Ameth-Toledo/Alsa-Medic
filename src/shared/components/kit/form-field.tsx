import type {
	InputHTMLAttributes,
	ReactNode,
	SelectHTMLAttributes,
	TextareaHTMLAttributes,
} from "react";

const controlStyles =
	"w-full rounded-lg border bg-background px-3 text-xs text-foreground outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:bg-muted";

function borderFor(error?: string) {
	return error ? "border-red-500" : "border-border";
}

interface FieldProps {
	label: string;
	error?: string;
	wide?: boolean;
}

function Field({
	label,
	error,
	wide,
	children,
}: FieldProps & { children: ReactNode }) {
	return (
		<div className={`min-w-0 space-y-1 ${wide ? "sm:col-span-2" : ""}`}>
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
}: FieldProps & InputHTMLAttributes<HTMLInputElement>) {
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
}: FieldProps & SelectHTMLAttributes<HTMLSelectElement>) {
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
}: FieldProps & TextareaHTMLAttributes<HTMLTextAreaElement>) {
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
