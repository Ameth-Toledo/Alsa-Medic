import type { Transaction } from "../../domain/models/transaction";
import type { TransactionCategory } from "../../domain/models/transaction-category";
import type { TransactionForm } from "../../domain/models/transaction-form";
import type { TransactionType } from "../../domain/models/transaction-type";

/** Lo que necesita el formulario, sin importar quién lo pinte. */
export interface TransactionFormOptions {
	initialType: TransactionType;
	/** Movimiento manual que se edita; sin él, se crea uno nuevo. */
	transaction?: Transaction;
	initialProjectId?: string;
	/** Categorías de la API; el formulario ofrece las que no son del sistema. */
	categories: TransactionCategory[];
	onClose: () => void;
	/** Debe lanzar si no se pudo guardar; el formulario muestra el mensaje y se queda abierto. */
	onSave: (form: TransactionForm) => Promise<void>;
}
