import { DeleteTransactionUseCase } from "../domain/use-cases/delete-transaction";
import { GetTransactionsUseCase } from "../domain/use-cases/get-transactions";
import { SaveTransactionUseCase } from "../domain/use-cases/save-transaction";
import {
	creditRequestRepository,
	transactionRepository,
} from "./transaction-repository";

export const getTransactionsUseCase = new GetTransactionsUseCase(
	transactionRepository,
);
export const deleteTransactionUseCase = new DeleteTransactionUseCase(
	transactionRepository,
);
export const saveTransactionUseCase = new SaveTransactionUseCase(
	transactionRepository,
	creditRequestRepository,
);
