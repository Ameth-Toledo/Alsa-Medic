export interface SegmentedControlProps<T extends string> {
	label: string;
	options: { value: T; label: string }[];
	value: T;
	onChange: (value: T) => void;
	fullWidth?: boolean;
}
