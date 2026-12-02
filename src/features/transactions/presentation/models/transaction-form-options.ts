import type { Transaction } from "../../domain/models/transaction";
import type { TransactionForm } from "../../domain/models/transaction-form";
import type { TransactionType } from "../../domain/models/transaction-type";

/** Lo que necesita el formulario, sin importar quién lo pinte. */
export interface TransactionFormOptions {
	initialType: TransactionType;
	/** Movimiento manual que se edita; sin él, se crea uno nuevo. */
	transaction?: Transaction;
	initialProjectId?: string;
	onClose: () => void;
	onSave: (form: TransactionForm) => void;
}
