"use client";

import { ArrowDown, ArrowLeftRight, ArrowUp, SearchX } from "lucide-react";
import type { ReactNode } from "react";
import type { Transaction } from "../../domain/models/transaction";
import ConfirmDialog from "../../../../shared/components/kit/confirm-dialog";
import {
	EmptyState,
	ErrorState,
	LoadingState,
} from "../../../../shared/components/kit/data-states";
import Pagination from "../../../../shared/components/kit/pagination";
import { buttonStyles } from "../../../../shared/components/kit/styles";
import ViewHeader from "../../../../shared/components/kit/view-header";
import LedgerFilters from "../components/ledger-filters";
import LedgerSummary from "../components/ledger-summary";
import TransactionModal from "../components/transaction-modal";
import TransactionsTable from "../components/transactions-table";
import { LEDGER_PAGE_SIZE, useLedgerView } from "../viewmodels/use-ledger-view";

interface TransactionsViewProps {
	/** Editor del abono de venta que originó un ingreso; lo aporta la pantalla que une Ventas y el libro. */
	renderPaymentEditor?: (transaction: Transaction, onClose: () => void, onSaved: () => void) => ReactNode;
}

export default function TransactionsView({ renderPaymentEditor }: TransactionsViewProps) {
	const ledger = useLedgerView();

	const actions = (
		<>
			<button type="button" onClick={() => ledger.openCreate("Egreso")} className={buttonStyles.secondary}>
				<ArrowDown aria-hidden="true" className="size-4" />
				Egreso
			</button>
			<button type="button" onClick={() => ledger.openCreate("Ingreso")} className={buttonStyles.primary}>
				<ArrowUp aria-hidden="true" className="size-4" />
				Ingreso
			</button>
		</>
	);

	const renderContent = () => {
		if (ledger.isLoading) return <LoadingState label="Cargando movimientos…" />;
		if (ledger.error) {
			return <ErrorState message={ledger.error} onRetry={ledger.retry} />;
		}

		return (
			<>
				<LedgerSummary totals={ledger.totals} />

				<div className="overflow-hidden rounded-xl border border-border bg-background">
					{ledger.isEmpty ? (
						<EmptyState
							Icon={ArrowLeftRight}
							message="Aún no hay movimientos"
							actions={actions}
						/>
					) : (
						<>
							<LedgerFilters
								filters={ledger.filters}
								categories={ledger.categories}
								projects={ledger.projects}
								hasFilters={ledger.hasFilters}
								canExport={ledger.total > 0}
								onChange={ledger.updateFilters}
								onClear={ledger.clearFilters}
								onExport={ledger.exportCsv}
							/>

							{ledger.total === 0 ? (
								<EmptyState
									Icon={SearchX}
									message="No hay movimientos con estos filtros"
									actions={
										<button type="button" onClick={ledger.clearFilters} className={buttonStyles.secondary}>
											Limpiar filtros
										</button>
									}
								/>
							) : (
								<>
									<TransactionsTable
										rows={ledger.rows}
										onEdit={ledger.openEdit}
										onEditPayment={ledger.openPaymentEditor}
										onDelete={ledger.askDelete}
									/>
									<Pagination
										page={ledger.page}
										pageSize={LEDGER_PAGE_SIZE}
										total={ledger.total}
										onChange={ledger.changePage}
									/>
								</>
							)}
						</>
					)}
				</div>
			</>
		);
	};

	return (
		<div className="space-y-6">
			<ViewHeader
				title="Ingresos y Egresos"
				subtitle="Libro de movimientos financieros"
				actions={actions}
			/>
			{renderContent()}
			{ledger.modal && (
				<TransactionModal
					initialType={ledger.modal.type}
					transaction={ledger.modal.transaction}
					projects={ledger.projects}
					categories={ledger.formCategories}
					onClose={ledger.closeModal}
					onSave={ledger.save}
				/>
			)}
			{ledger.paymentToEdit &&
				renderPaymentEditor?.(ledger.paymentToEdit, ledger.closePaymentEditor, ledger.paymentSaved)}
			{ledger.toDelete && (
				<ConfirmDialog
					title="Eliminar movimiento"
					message="El movimiento se eliminará y cambiarán Bancos y los totales. Esta acción no se puede deshacer."
					onCancel={ledger.cancelDelete}
					onConfirm={ledger.confirmDelete}
				/>
			)}
		</div>
	);
}
