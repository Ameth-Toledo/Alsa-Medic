export interface SettingsApi {
	business_name: string;
	slogan: string;
	phone: string;
	rfc: string;
	address: string;
	currency: "MXN" | "USD";
	theme: "light" | "dark";
	income_categories: string[];
	expense_categories: string[];
}
