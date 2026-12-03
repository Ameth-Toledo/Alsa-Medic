export interface PasswordFieldProps {
	id: string;
	label: string;
	value: string;
	error?: string;
	autoComplete: "current-password" | "new-password";
	onChange: (value: string) => void;
}
