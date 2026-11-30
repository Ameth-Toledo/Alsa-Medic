import type { ReactNode } from "react";
import type { Transaction } from "../../../transactions/domain/models/transaction";
import type { TransactionType } from "../../../transactions/domain/models/transaction-type";

export interface BankViewProps {
	transactions: Transaction[] | null;
	error: string | null;
	isLoading: boolean;
	onRetry: () => void;
	/** La app decide qué formulario se abre para registrar un movimiento. */
	renderTransactionModal: (type: TransactionType, onClose: () => void) => ReactNode;
}
