import type { Transaction } from "../../../transactions/domain/models/transaction";

export interface ProjectTransactionsTableProps {
	transactions: Transaction[];
}
