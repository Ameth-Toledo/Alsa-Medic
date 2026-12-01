"use client";

import { CircleDollarSign, FileText, Plus, SearchX, Users, Wallet } from "lucide-react";
import { formatAmount } from "../../../../core/lib/format-amount";
import {
	EmptyState,
	ErrorState,
	LoadingState,
} from "../../../../shared/components/kit/data-states";
import SearchField from "../../../../shared/components/kit/search-field";
import { buttonStyles } from "../../../../shared/components/kit/styles";
import { SummaryGrid } from "../../../../shared/components/kit/summary-card";
import ViewHeader from "../../../../shared/components/kit/view-header";
import ClientModal from "../components/client-modal";
import ClientsTable from "../components/clients-table";
import { useClientsView } from "../viewmodels/use-clients-view";

export default function ClientsView() {
	const {
		summary,
		error,
		isLoading,
		retry,
		saveClient,
		query,
		rows,
		modal,
		isClientOpen,
		hasClients,
		search,
		clearSearch,
		printStatements,
		openCreate,
		openEdit,
		closeModal,
	} = useClientsView();

	const newButton = (label: string) => (
		<button type="button" onClick={openCreate} className={buttonStyles.primary}>
			<Plus aria-hidden="true" className="size-4" />
			{label}
		</button>
	);

	const renderContent = () => {
		if (isLoading) return <LoadingState label="Cargando clientes…" />;
		if (error || !summary) {
			return <ErrorState message={error ?? ""} onRetry={retry} />;
		}

		return (
			<>
				<SummaryGrid
					cards={[
						{
							label: "Clientes registrados",
							value: String(summary.count),
							Icon: Users,
						},
						{
							label: "Total por cobrar",
							value: formatAmount(summary.totalReceivable),
							detail: "Suma de saldos",
							Icon: Wallet,
						},
						{
							label: "Con adeudo",
							value: String(summary.withDebt),
							detail: "clientes deben",
							Icon: CircleDollarSign,
							tone: summary.withDebt > 0 ? "negative" : "neutral",
							emphasis: summary.withDebt > 0,
						},
					]}
				/>

				<div className="overflow-hidden rounded-xl border border-border bg-background">
					{!hasClients ? (
						<EmptyState
							Icon={Users}
							message="Aún no hay clientes"
							actions={newButton("Crear primer cliente")}
						/>
					) : (
						<>
							<div className="border-b border-border p-4">
								<SearchField
									value={query}
									onChange={search}
									placeholder="Buscar cliente…"
								/>
							</div>
							{rows.length === 0 ? (
								<EmptyState
									Icon={SearchX}
									message="No hay resultados con esta búsqueda"
									actions={
										<button
											type="button"
											onClick={clearSearch}
											className={buttonStyles.secondary}
										>
											Limpiar búsqueda
										</button>
									}
								/>
							) : (
								<ClientsTable rows={rows} onEdit={openEdit} />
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
				title="Clientes"
				subtitle="Registra clientes y controla su cuenta por cobrar"
				actions={
					<>
						<button
							type="button"
							onClick={printStatements}
							disabled={!hasClients}
							className={buttonStyles.secondary}
						>
							<FileText aria-hidden="true" className="size-4" />
							Estados de cuenta PDF
						</button>
						{newButton("Nuevo cliente")}
					</>
				}
			/>
			{renderContent()}
			<ClientModal
				open={isClientOpen}
				client={modal?.client}
				onClose={closeModal}
				onSave={saveClient}
			/>
		</div>
	);
}
