import type { TransactionFormOptions } from "./transaction-form-options";
import type { TransactionProjectOption } from "./transaction-project-option";

export interface TransactionModalProps extends TransactionFormOptions {
	projects: TransactionProjectOption[];
}
