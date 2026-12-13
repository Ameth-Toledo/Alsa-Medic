"use client";

import TransactionsView from "../../features/transactions/presentation/views/transactions-view";
import LedgerPaymentEditor from "./ledger-payment-editor";

/** Libro de movimientos con la edición de abonos de venta, que vive en Ventas. */
export default function TransactionsScreen() {
	return (
		<TransactionsView
			renderPaymentEditor={(transaction, onClose, onSaved) => (
				<LedgerPaymentEditor
					key={transaction.id}
					transaction={transaction}
					onClose={onClose}
					onSaved={onSaved}
				/>
			)}
		/>
	);
}
