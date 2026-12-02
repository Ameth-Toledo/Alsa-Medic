import type { Transaction } from "../../domain/models/transaction";
import type { TransactionRow } from "./transaction-row";

export interface TransactionsTableProps {
	rows: TransactionRow[];
	onEdit: (transaction: Transaction) => void;
	onDelete: (transaction: Transaction) => void;
}
