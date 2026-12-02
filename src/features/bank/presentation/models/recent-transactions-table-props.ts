import type { BankMovement } from "../../domain/models/bank-movement";

export interface RecentTransactionsTableProps {
	movements: BankMovement[];
}
