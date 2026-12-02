import type { CreditForm } from "../../domain/models/credit-form";

export interface CreditFormOptions {
	onClose: () => void;
	onSave: (form: CreditForm) => void;
}
