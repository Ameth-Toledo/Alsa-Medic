"use client";

import { BadgeCheck, CircleDollarSign, FileText, Plus, SearchX } from "lucide-react";
import { formatAmount } from "../../../../core/lib/format-amount";
import {
	EmptyState,
	ErrorState,
	LoadingState,
} from "../../../../shared/components/kit/data-states";
import DownloadButton from "../../../../shared/components/kit/download-button";
import SearchField from "../../../../shared/components/kit/search-field";
import SegmentedControl from "../../../../shared/components/kit/segmented-control";
import { buttonStyles } from "../../../../shared/components/kit/styles";
import { SummaryGrid } from "../../../../shared/components/kit/summary-card";
import ViewHeader from "../../../../shared/components/kit/view-header";
import { quotationStatusFilters } from "../../domain/models/quotation-status-filter";
import QuotationModal from "../components/quotation-modal";
import QuotationsTable from "../components/quotations-table";
import { useQuotationsView } from "../viewmodels/use-quotations-view";

const statusOptions = quotationStatusFilters.map((value) => ({ value, label: value }));

export default function QuotationsView() {
	const view = useQuotationsView();

	const newButton = (label: string) => (
		<button
			type="button"
			onClick={view.openCreate}
			aria-expanded={view.modal.open}
			aria-controls="quotation-panel"
			className={buttonStyles.primary}
		>
			<Plus aria-hidden="true" className="size-4" />
			{label}
		</button>
	);

	const renderContent = () => {
		if (view.isLoading) return <LoadingState label="Cargando cotizaciones…" />;
		if (view.error || !view.summary) {
			return <ErrorState message={view.error ?? ""} onRetry={view.retry} />;
		}

		return (
			<>
				<SummaryGrid
					columns={3}
					cards={[
						{
							label: "Cotizaciones",
							value: String(view.summary.count),
							detail: "Folios COT-01 … COT-1000",
							Icon: FileText,
						},
						{
							label: "Monto cotizado",
							value: formatAmount(view.summary.totalAmount),
							detail: "Suma de todas",
							Icon: CircleDollarSign,
						},
						{
							label: "Aceptadas",
							value: String(view.summary.accepted),
							detail: "incluye convertidas en venta",
							Icon: BadgeCheck,
							tone: view.summary.accepted > 0 ? "positive" : "neutral",
						},
					]}
				/>

				<div className="overflow-hidden rounded-xl border border-border bg-background">
					{!view.hasQuotations ? (
						<EmptyState
							Icon={FileText}
							message="Aún no hay cotizaciones"
							description="Cotiza productos a un cliente o prospecto y genera el PDF para enviárselo."
							actions={newButton("Crear la primera cotización")}
						/>
					) : (
						<>
							<div className="flex flex-wrap items-center gap-3 border-b border-border p-4">
								<SearchField
									value={view.query}
									onChange={view.search}
									placeholder="Buscar folio o cliente…"
								/>
								<SegmentedControl
									label="Filtrar por estado"
									options={statusOptions}
									value={view.status}
									onChange={view.changeStatus}
								/>
								<div className="ml-auto">
									<DownloadButton
										label="CSV"
										doneLabel="Listo"
										description="Exportar las cotizaciones filtradas a CSV"
										disabled={view.rows.length === 0}
										onDownload={view.exportCsv}
									/>
								</div>
							</div>
							{view.rows.length === 0 ? (
								<EmptyState
									Icon={SearchX}
									message="No hay cotizaciones con estos filtros"
									actions={
										<button
											type="button"
											onClick={view.clearFilters}
											className={buttonStyles.secondary}
										>
											Limpiar filtros
										</button>
									}
								/>
							) : (
								<QuotationsTable
									rows={view.rows}
									onPrint={view.printQuotation}
									onEdit={view.openEdit}
								/>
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
				title="Cotizaciones"
				subtitle="Cotiza productos a tus clientes al precio que tú definas y genera el PDF"
				actions={newButton("Nueva cotización")}
			/>
			{renderContent()}
			<QuotationModal
				open={view.modal.open}
				quotation={view.modal.quotation}
				onClose={view.closeModal}
				onSave={view.saveQuotation}
			/>
		</div>
	);
}
