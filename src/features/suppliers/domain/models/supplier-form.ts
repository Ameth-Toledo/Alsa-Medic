export interface SupplierForm {
	name: string;
	contact: string;
	phone: string;
	email: string;
	rfc: string;
	notes: string;
}

export type SupplierFormErrors = Partial<Record<keyof SupplierForm, string>>;
