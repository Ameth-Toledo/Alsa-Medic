interface SegmentedControlProps<T extends string> {
	label: string;
	options: { value: T; label: string }[];
	value: T;
	onChange: (value: T) => void;
	fullWidth?: boolean;
}

export default function SegmentedControl<T extends string>({
	label,
	options,
	value,
	onChange,
	fullWidth = false,
}: SegmentedControlProps<T>) {
	return (
		<div
			role="group"
			aria-label={label}
			className={`flex max-w-full gap-1 overflow-x-auto rounded-lg border border-border p-1 ${fullWidth ? "w-full" : ""}`}
		>
			{options.map((option) => (
				<button
					key={option.value}
					type="button"
					onClick={() => onChange(option.value)}
					aria-pressed={value === option.value}
					className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring ${fullWidth ? "flex-1" : ""} ${
						value === option.value
							? "bg-muted text-foreground"
							: "text-muted-foreground hover:text-foreground"
					}`}
				>
					{option.label}
				</button>
			))}
		</div>
	);
}
