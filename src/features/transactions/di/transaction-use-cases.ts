import { GetTransactionsUseCase } from "../domain/use-cases/get-transactions";
import { SaveTransactionUseCase } from "../domain/use-cases/save-transaction";
import {
	creditRequestRepository,
	transactionRepository,
} from "./transaction-repository";

export const getTransactionsUseCase = new GetTransactionsUseCase(
	transactionRepository,
);
export const saveTransactionUseCase = new SaveTransactionUseCase(
	transactionRepository,
	creditRequestRepository,
);
