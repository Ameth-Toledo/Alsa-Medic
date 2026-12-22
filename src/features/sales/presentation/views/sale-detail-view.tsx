"use client";

import {
	ArrowLeft,
	CreditCard,
	DollarSign,
	Pencil,
	Trash2,
} from "lucide-react";
import { useState } from "react";
import type { SalePayment } from "../../domain/models/sale-payment";
import { useSaleProjects } from "../viewmodels/use-sale-projects";
import { getClientBalance, getSaleBalance, getSaleStatus } from "../../domain/sale-status-rules";
import NewSaleModal from "../components/new-sale-modal";
import ConfirmDeleteSaleModal from "../components/confirm-delete-sale-modal";
import RegisterCreditNoteModal from "../components/register-credit-note-modal";
import RegisterPaymentModal from "../components/register-payment-modal";
import SaleBalancePanel from "../components/sale-balance-panel";
import SaleClientPanel from "../components/sale-client-panel";
import SaleConceptTable from "../components/sale-concept-table";
import SaleDocumentsFolder from "../components/sale-documents-folder";
import SaleNotesPanel from "../components/sale-notes-panel";
import SalePaymentHistory from "../components/sale-payment-history";
import SaleStatusBadge from "../components/sale-status-badge";
import { formatSaleLongDate } from "../format-sale-date";
import { useSaleDetail } from "../viewmodels/use-sale-detail";
import { useSaleDocuments } from "../viewmodels/use-sale-documents";

const primaryButton =
	"inline-flex items-center justify-center gap-2 rounded-lg bg-[#D5FF66] px-4 py-2 text-xs font-medium text-[#0a0a0a] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50";
const secondaryButton =
	"inline-flex items-center justify-center gap-2 rounded-lg border border-border px-4 py-2 text-xs font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50";
const iconButton =
	"inline-flex size-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50";

export default function SaleDetailView({ folio = "" }: { folio?: string }) {
	const {
		folio: detailFolio,
		sale,
		sales,
		isLoading,
		error,
		notFound,
		savePayment,
		registerCreditNote,
		updateSale,
		deleteSale,
		retry,
	} = useSaleDetail(folio);
	const [isPaymentOpen, setIsPaymentOpen] = useState(false);
	const [isCreditNoteOpen, setIsCreditNoteOpen] = useState(false);
	const [isDeleteOpen, setIsDeleteOpen] = useState(false);
	const [isEditOpen, setIsEditOpen] = useState(false);
	const [editingPayment, setEditingPayment] = useState<SalePayment | undefined>();
	const projects = useSaleProjects(isPaymentOpen);
	const documents = useSaleDocuments(sale);

	const [deleteError, setDeleteError] = useState("");

	const handleDelete = async () => {
		setDeleteError("");
		const result = await deleteSale();
		if (!result.ok) {
			setDeleteError(result.error ?? "No se pudo eliminar la venta.");
			return;
		}
		setIsDeleteOpen(false);
		window.location.assign("/ventas");
	};

	return (
		<div className="space-y-6">
			<a
				href="/ventas"
				className="inline-flex items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-foreground"
			>
				<ArrowLeft aria-hidden="true" className="size-4" />
				Ventas
			</a>

			{isLoading ? (
				<div className="rounded-xl border border-border bg-background p-5 text-xs text-muted-foreground">
					Cargando venta…
				</div>
			) : error ? (
				<div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-background p-5 text-xs">
					<p className="text-red-600 dark:text-red-400">{error}</p>
					<button type="button" onClick={retry} className={secondaryButton}>
						Reintentar
					</button>
				</div>
			) : notFound || !sale ? (
				<div className="rounded-xl border border-border bg-background p-8 text-center">
					<h1 className="text-sm font-semibold text-foreground">Venta no encontrada</h1>
					<p className="mt-2 text-xs text-muted-foreground">
						La venta {detailFolio || "solicitada"} no existe o fue eliminada.
					</p>
					<a href="/ventas" className={`${secondaryButton} mt-5`}>
						Volver al listado
					</a>
				</div>
			) : (
				<>
					<div className="flex flex-wrap items-start justify-between gap-4">
						<div className="min-w-0">
							<h1 className="text-xl font-semibold text-foreground">{sale.folio}</h1>
							<p className="mt-1 text-xs text-muted-foreground">
								{sale.quotationFolio ? `Cotización ${sale.quotationFolio} · ` : ""}
								Venta a {sale.client} · {formatSaleLongDate(sale.date)}
							</p>
							<div className="mt-3 flex flex-wrap items-center gap-2">
								{sale.quotationFolio && (
									<span className="inline-flex rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
										Cotización {sale.quotationFolio}
									</span>
								)}
								<SaleStatusBadge status={getSaleStatus(sale)} />
								<span className="inline-flex rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-foreground">
									{sale.client}
								</span>
								{sale.project && (
									<span className="inline-flex rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
										{sale.project}
									</span>
								)}
							</div>
						</div>

						<div className="flex flex-wrap items-center justify-end gap-2">
							<button
								type="button"
								onClick={() => setIsPaymentOpen(true)}
								disabled={getSaleBalance(sale) === 0}
								aria-expanded={isPaymentOpen}
								aria-controls="register-payment-panel"
								className={primaryButton}
							>
								<DollarSign aria-hidden="true" className="size-4" />
								Registrar abono
							</button>
							<button
								type="button"
								onClick={() => setIsCreditNoteOpen(true)}
								disabled={getSaleBalance(sale) === 0}
								aria-expanded={isCreditNoteOpen}
								aria-controls="credit-note-panel"
								className={secondaryButton}
							>
								<CreditCard aria-hidden="true" className="size-4" />
								Nota de crédito
							</button>
							<button
								type="button"
								onClick={() => setIsEditOpen(true)}
								aria-expanded={isEditOpen}
								aria-controls="new-sale-panel"
								title="Editar venta"
								aria-label="Editar venta"
								className={iconButton}
							>
								<Pencil aria-hidden="true" className="size-4" />
							</button>
							<button
								type="button"
								onClick={() => setIsDeleteOpen(true)}
								aria-label="Eliminar venta"
								className={`${iconButton} hover:text-red-600 dark:hover:text-red-400`}
							>
								<Trash2 aria-hidden="true" className="size-4" />
							</button>
						</div>
					</div>

					<div className="space-y-6">
						<div className="flex flex-wrap items-end justify-between gap-3 rounded-xl border border-border bg-background p-5">
							<div>
								<p className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
									Cliente
								</p>
								<h2 className="mt-1 text-sm font-semibold text-foreground">
									{sale.client}
								</h2>
							</div>
							<p className="text-xs text-muted-foreground">
								{sale.folio} · {formatSaleLongDate(sale.date)}
							</p>
						</div>
						<div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_280px]">
							<section className="min-w-0 rounded-xl border border-border bg-background">
								<div className="border-b border-border p-5">
									<h2 className="text-sm font-semibold text-foreground">Conceptos</h2>
									<p className="mt-1 text-xs text-muted-foreground">
										Insumos médicos de la venta
									</p>
								</div>
								<div className="p-5">
									<SaleConceptTable sale={sale} />
								</div>
							</section>
							<div className="space-y-6 lg:self-start">
								<SaleBalancePanel
									sale={sale}
									onRegisterPayment={() => setIsPaymentOpen(true)}
									paymentOpen={isPaymentOpen}
								/>
								<SaleDocumentsFolder documents={documents} />
							</div>
						</div>

						<section className="rounded-xl border border-border bg-background p-5">
							<h2 className="text-sm font-semibold text-foreground">
								Historial de abonos
							</h2>
							<div className="mt-4">
								<SalePaymentHistory
									payments={sale.payments ?? []}
									onEdit={(payment) => {
										setEditingPayment(payment);
										setIsPaymentOpen(true);
									}}
								/>
							</div>
						</section>

						<div className="grid gap-4 md:grid-cols-2">
							<SaleClientPanel
								client={sale.client}
								totalBalance={getClientBalance(sales, sale.client)}
							/>
							<SaleNotesPanel notes={sale.notes} />
						</div>
					</div>

					<RegisterPaymentModal
						open={isPaymentOpen}
						sale={sale}
						payment={editingPayment}
						projects={projects}
						onClose={() => {
							setIsPaymentOpen(false);
							setEditingPayment(undefined);
						}}
						onApply={savePayment}
					/>
					<RegisterCreditNoteModal
						open={isCreditNoteOpen}
						sale={sale}
						onClose={() => setIsCreditNoteOpen(false)}
						onApply={registerCreditNote}
					/>
					<NewSaleModal
						open={isEditOpen}
						sale={sale}
						onClose={() => setIsEditOpen(false)}
						onCreate={updateSale}
					/>
					<ConfirmDeleteSaleModal
						open={isDeleteOpen}
						sale={sale}
						onClose={() => {
							setIsDeleteOpen(false);
							setDeleteError("");
						}}
						onConfirm={handleDelete}
						error={deleteError}
					/>
				</>
			)}
		</div>
	);
}
