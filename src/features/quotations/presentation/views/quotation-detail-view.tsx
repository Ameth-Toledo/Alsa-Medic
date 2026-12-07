"use client";

import { ArrowLeft, ExternalLink, ReceiptText, FileDown, FileText, Pencil, Trash2 } from "lucide-react";
import Badge from "../../../../shared/components/kit/badge";
import ConfirmDialog from "../../../../shared/components/kit/confirm-dialog";
import {
	ErrorState,
	LoadingState,
	NotFoundState,
} from "../../../../shared/components/kit/data-states";
import {
	DetailLayout,
	KeyValueList,
	Section,
	SidePanel,
} from "../../../../shared/components/kit/detail";
import { buttonStyles } from "../../../../shared/components/kit/styles";
import ViewHeader from "../../../../shared/components/kit/view-header";
import QuotationLinesTable from "../components/quotation-lines-table";
import QuotationModal from "../components/quotation-modal";
import QuotationStatusBadge from "../components/quotation-status-badge";
import QuotationTotalPanel from "../components/quotation-total-panel";
import { useQuotationDetailView } from "../viewmodels/use-quotation-detail-view";

const iconButton =
	"inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-border text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring";

export default function QuotationDetailView() {
	const view = useQuotationDetailView();

	if (view.error) return <ErrorState message={view.error} onRetry={view.retry} />;
	if (view.isLoading) return <LoadingState label="Cargando cotización…" />;
	if (!view.quotation) {
		return (
			<NotFoundState
				title="No encontramos esta cotización"
				backHref="/cotizaciones"
				backLabel="Cotizaciones"
			/>
		);
	}

	const { quotation } = view;

	return (
		<div className="space-y-6">
			<a
				href="/cotizaciones"
				className="inline-flex items-center gap-2 rounded text-xs text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
			>
				<ArrowLeft aria-hidden="true" className="size-4" />
				Cotizaciones
			</a>

			<ViewHeader
				title={quotation.folio}
				subtitle={view.subtitle}
				actions={
					<>
						<button type="button" onClick={view.printQuotation} className={buttonStyles.primary}>
							<FileDown aria-hidden="true" className="size-4" />
							Generar PDF
						</button>
						<button type="button" onClick={view.printStatement} className={buttonStyles.secondary}>
							<FileText aria-hidden="true" className="size-4" />
							Estado de cuenta
						</button>
						{view.canConvert && (
							<button type="button" onClick={view.openConvert} className={buttonStyles.secondary}>
								<ReceiptText aria-hidden="true" className="size-4" />
								Convertir en venta
							</button>
						)}
						{view.isConverted && view.saleHref && (
							<a href={view.saleHref} className={buttonStyles.secondary}>
								<ExternalLink aria-hidden="true" className="size-4" />
								Ver venta
							</a>
						)}
						<button
							type="button"
							onClick={view.openEdit}
							aria-label={`Editar ${quotation.folio}`}
							title="Editar"
							className={iconButton}
						>
							<Pencil aria-hidden="true" className="size-4" />
						</button>
						<button
							type="button"
							onClick={view.askDelete}
							aria-label={`Eliminar ${quotation.folio}`}
							title="Eliminar"
							className={`${iconButton} hover:text-red-600 dark:hover:text-red-400`}
						>
							<Trash2 aria-hidden="true" className="size-4" />
						</button>
					</>
				}
			>
				<div className="mt-3 flex flex-wrap items-center gap-2">
					<QuotationStatusBadge status={quotation.status} />
					<Badge>{quotation.clientName}</Badge>
					<Badge tone="amber">{view.validUntilLabel}</Badge>
				</div>
			</ViewHeader>

			{view.convertError && (
				<p role="alert" className="rounded-lg bg-red-500/10 p-3 text-xs text-red-700 dark:text-red-300">
					{view.convertError}
				</p>
			)}

			<DetailLayout
				aside={
					<>
						<QuotationTotalPanel
							total={view.totals.total}
							status={quotation.status}
							statusOptions={view.statusOptions}
							isConverted={view.isConverted}
							saleFolio={quotation.saleFolio}
							saleHref={view.saleHref}
							onPrint={view.printQuotation}
							onStatusChange={view.changeStatus}
						/>
						<SidePanel title="Resumen">
							<KeyValueList items={view.summary} />
						</SidePanel>
					</>
				}
			>
				<Section title="Productos cotizados">
					<QuotationLinesTable
						lines={quotation.lines}
						totals={view.totals}
						ivaRate={quotation.ivaRate}
					/>
					{quotation.notes && (
						<div className="border-t border-border p-4">
							<p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
								Condiciones / notas
							</p>
							<p className="mt-1 whitespace-pre-line text-xs leading-5 text-foreground">
								{quotation.notes}
							</p>
						</div>
					)}
				</Section>
			</DetailLayout>

			<QuotationModal
				open={view.modal === "edit"}
				quotation={quotation}
				onClose={view.closeModal}
				onSave={view.saveQuotation}
			/>
			{view.modal === "convert" && (
				<ConfirmDialog
					title={`Convertir ${quotation.folio} en venta`}
					message={`Se creará una venta para ${quotation.clientName} con los conceptos de esta cotización y quedará pendiente de cobro.`}
					onCancel={view.closeModal}
					confirmLabel="Convertir"
					tone="primary"
					onConfirm={view.confirmConvert}
				/>
			)}
			{view.modal === "delete" && (
				<ConfirmDialog
					title={`Eliminar ${quotation.folio}`}
					message={`Se eliminará la cotización ${quotation.folio} de ${quotation.clientName}. Esta acción no se puede deshacer.`}
					onCancel={view.closeModal}
					onConfirm={view.confirmDelete}
				/>
			)}
		</div>
	);
}
