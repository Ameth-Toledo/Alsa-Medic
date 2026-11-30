import type { Project } from "../../../projects/domain/models/project";
import type { Transaction } from "../../domain/models/transaction";

export interface TransactionsTableProps {
	transactions: Transaction[];
	projects: Project[];
	onEdit: (transaction: Transaction) => void;
	onDelete: (transaction: Transaction) => void;
}
