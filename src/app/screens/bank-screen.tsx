"use client";

import BankView from "../../features/bank/presentation/views/bank-view";
import TransactionModal from "../../features/transactions/presentation/components/transaction-modal";
import { useTransactions } from "../../features/transactions/presentation/viewmodels/use-transactions";

/** Compone Bancos con el formulario de Movimientos. */
export default function BankScreen() {
	const { projects, categories, saveTransaction } = useTransactions();

	return (
		<BankView
			renderTransactionModal={(type, onClose, onSaved) => (
				<TransactionModal
					initialType={type}
					projects={projects}
					categories={categories}
					onClose={onClose}
					onSave={async (form) => {
						await saveTransaction(form);
						onSaved();
					}}
				/>
			)}
		/>
	);
}
