"use client";

import { CreditCard, Percent, Plus, Wallet } from "lucide-react";
import { formatAmount } from "../../../../core/lib/format-amount";
import {
	EmptyState,
	ErrorState,
	LoadingState,
} from "../../../../shared/components/kit/data-states";
import { buttonStyles } from "../../../../shared/components/kit/styles";
import { SummaryGrid } from "../../../../shared/components/kit/summary-card";
import ViewHeader from "../../../../shared/components/kit/view-header";
import CreditDeleteModal from "../components/credit-delete-modal";
import CreditModal from "../components/credit-modal";
import CreditPaymentModal from "../components/credit-payment-modal";
import CreditsTable from "../components/credits-table";
import { useCreditsView } from "../viewmodels/use-credits-view";

export default function CreditsView() {
	const {
		summary,
		error,
		isLoading,
		retry,
		rows,
		modal,
		hasCredits,
		createCredit,
		savePayment,
		openCreate,
		closeCreate,
		openPayment,
		closePayment,
		openDelete,
		closeDelete,
		confirmDelete,
	} = useCreditsView();

	const newButton = (label: string) => (
		<button type="button" onClick={openCreate} className={buttonStyles.primary}>
			<Plus aria-hidden="true" className="size-4" />
			{label}
		</button>
	);

	const renderContent = () => {
		if (isLoading) return <LoadingState label="Cargando créditos…" />;
		if (error || !summary) {
			return <ErrorState message={error ?? ""} onRetry={retry} />;
		}

		return (
			<>
				<SummaryGrid
					cards={[
						{
							label: "Créditos activos",
							value: String(summary.active),
							detail: `${summary.total} en total`,
							Icon: CreditCard,
						},
						{
							label: "Créditos por pagar",
							value: formatAmount(summary.payable),
							detail: "Saldo de capital (pasivo)",
							Icon: Wallet,
							tone: summary.payable > 0 ? "negative" : "neutral",
						},
						{
							label: "Intereses pagados",
							value: formatAmount(summary.interestPaid),
							detail: "Costo del financiamiento",
							Icon: Percent,
						},
					]}
				/>

				<div className="overflow-hidden rounded-xl border border-border bg-background">
					{!hasCredits ? (
						<EmptyState
							Icon={CreditCard}
							message="Aún no hay créditos"
							actions={newButton("Registrar el primero")}
						/>
					) : (
						<CreditsTable
							rows={rows}
							onPayment={openPayment}
							onDelete={openDelete}
						/>
					)}
				</div>
			</>
		);
	};

	return (
		<div className="space-y-6">
			<ViewHeader
				title="Créditos"
				subtitle="Préstamos y financiamientos (pasivos) y su gestión"
				actions={newButton("Nuevo crédito")}
			/>
			{renderContent()}
			{modal.isCreateOpen && (
				<CreditModal onClose={closeCreate} onSave={createCredit} />
			)}
			{modal.paymentCredit && (
				<CreditPaymentModal
					credit={modal.paymentCredit}
					onClose={closePayment}
					onSave={savePayment}
				/>
			)}
			{modal.deleteCredit && (
				<CreditDeleteModal
					credit={modal.deleteCredit}
					onClose={closeDelete}
					onConfirm={confirmDelete}
				/>
			)}
		</div>
	);
}
