import type { Transaction } from "../../domain/models/transaction";
import type { TransactionType } from "../../domain/models/transaction-type";

export type TransactionModalState = { type: TransactionType; transaction?: Transaction } | null;
