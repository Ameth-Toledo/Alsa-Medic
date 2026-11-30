import type { Transaction } from "../../../transactions/domain/models/transaction";

export interface RecentTransactionsTableProps {
	transactions: Transaction[];
}
