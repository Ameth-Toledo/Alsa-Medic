"use client";

import BankView from "../../features/bank/presentation/views/bank-view";
import TransactionModal from "../../features/transactions/presentation/components/transaction-modal";
import { useTransactions } from "../../features/transactions/presentation/viewmodels/use-transactions";

/** Compone Bancos con el formulario de Movimientos. */
export default function BankScreen() {
	const { projects, saveTransaction } = useTransactions();

	return (
		<BankView
			renderTransactionModal={(type, onClose, onSaved) => (
				<TransactionModal
					initialType={type}
					projects={projects}
					onClose={onClose}
					onSave={(form) => {
						saveTransaction(form);
						onSaved();
					}}
				/>
			)}
		/>
	);
}
