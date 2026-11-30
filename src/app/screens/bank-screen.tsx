"use client";

import BankView from "../../features/bank/presentation/views/bank-view";
import TransactionModal from "../../features/transactions/presentation/components/transaction-modal";
import { useTransactions } from "../../features/transactions/presentation/viewmodels/use-transactions";

export default function BankScreen() {
	const { data, error, isLoading, retry, saveTransaction } = useTransactions();

	return (
		<BankView
			transactions={data?.transactions ?? null}
			error={error}
			isLoading={isLoading}
			onRetry={retry}
			renderTransactionModal={(type, onClose) => (
				<TransactionModal
					initialType={type}
					projects={data?.projects ?? []}
					onClose={onClose}
					onSave={saveTransaction}
				/>
			)}
		/>
	);
}
