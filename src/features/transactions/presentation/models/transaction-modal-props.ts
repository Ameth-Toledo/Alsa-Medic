import type { Project } from "../../../projects/domain/models/project";
import type { Transaction } from "../../domain/models/transaction";
import type { TransactionForm } from "../../domain/models/transaction-form";
import type { TransactionType } from "../../domain/models/transaction-type";

export interface TransactionModalProps {
	initialType: TransactionType;
	/** Movimiento manual que se está editando. */
	transaction?: Transaction;
	initialProjectId?: string;
	projects: Project[];
	onClose: () => void;
	onSave: (form: TransactionForm) => void;
}
