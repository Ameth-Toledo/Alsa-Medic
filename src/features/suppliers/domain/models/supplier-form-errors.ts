import type { SupplierForm } from "./supplier-form";

export type SupplierFormErrors = Partial<Record<keyof SupplierForm, string>>;
