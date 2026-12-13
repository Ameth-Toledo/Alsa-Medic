import type { Transaction } from "../../domain/models/transaction";
import type { TransactionRow } from "./transaction-row";

export interface TransactionsTableProps {
	rows: TransactionRow[];
	onEdit: (transaction: Transaction) => void;
	/** Corrige el abono de venta que originó un ingreso automático. */
	onEditPayment: (transaction: Transaction) => void;
	onDelete: (transaction: Transaction) => void;
}
