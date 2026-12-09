import type { Credit } from "../../../../features/credits/domain/models/credit";
import type { CreditMovement } from "../../../../features/credits/domain/models/credit-movement";
import type { Transaction } from "../../../../features/transactions/domain/models/transaction";

export interface MappedCredits {
	credits: Credit[];
	movements: CreditMovement[];
	transactions: Transaction[];
}
