import type { TransactionForm } from "../../domain/models/transaction-form";
import type { TransactionType } from "../../domain/models/transaction-type";

/** Lo que necesita el formulario, sin importar quién lo pinte. */
export interface TransactionFormOptions {
	initialType: TransactionType;
	initialProjectId?: string;
	onClose: () => void;
	onSave: (form: TransactionForm) => void;
}
