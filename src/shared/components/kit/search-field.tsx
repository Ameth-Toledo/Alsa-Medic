import { Search } from "lucide-react";

interface SearchFieldProps {
	value: string;
	onChange: (value: string) => void;
	placeholder: string;
}

export default function SearchField({
	value,
	onChange,
	placeholder,
}: SearchFieldProps) {
	return (
		<div className="flex h-9 w-full min-w-0 items-center gap-2 rounded-lg border border-border bg-background px-3 focus-within:ring-2 focus-within:ring-ring sm:w-72">
			<Search aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
			<input
				type="text"
				inputMode="search"
				value={value}
				onChange={(event) => onChange(event.target.value)}
				placeholder={placeholder}
				aria-label={placeholder}
				className="h-full min-w-0 flex-1 appearance-none bg-transparent text-xs text-foreground outline-none placeholder:text-muted-foreground"
			/>
		</div>
	);
}
