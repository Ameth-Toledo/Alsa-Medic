"use client";

import {
	ArrowLeft,
	ArrowLeftRight,
	DollarSign,
	Pencil,
	Plus,
	Trash2,
} from "lucide-react";
import ConfirmDialog from "../../../../shared/components/kit/confirm-dialog";
import {
	EmptyState,
	ErrorState,
	LoadingState,
	NotFoundState,
} from "../../../../shared/components/kit/data-states";
import { DetailLayout, Section } from "../../../../shared/components/kit/detail";
import { buttonStyles, linkStyles } from "../../../../shared/components/kit/styles";
import ViewHeader from "../../../../shared/components/kit/view-header";
import { formatSupplierCode } from "../../domain/format-supplier-code";
import PaymentModal from "../components/payment-modal";
import PurchaseModal from "../components/purchase-modal";
import SupplierBalancePanel from "../components/supplier-balance-panel";
import SupplierContactPanel from "../components/supplier-contact-panel";
import SupplierDetailSummary from "../components/supplier-detail-summary";
import SupplierModal from "../components/supplier-modal";
import SupplierMovementConfirm from "../components/supplier-movement-confirm";
import SupplierMovementsTable from "../components/supplier-movements-table";
import type { SupplierDetailViewProps } from "../models/supplier-detail-view-props";
import { useSupplierDetailView } from "../viewmodels/use-supplier-detail-view";

export default function SupplierDetailView({ ledgerActions }: SupplierDetailViewProps) {
	const view = useSupplierDetailView(ledgerActions);
	const { detail, modal, openModal, closeModal } = view;

	if (view.error) return <ErrorState message={view.error} onRetry={view.retry} />;
	if (view.isLoading) return <LoadingState label="Cargando proveedor…" />;
	if (!detail) {
		return (
			<NotFoundState
				title="No encontramos este proveedor"
				backHref="/proveedores"
				backLabel="Proveedores"
			/>
		);
	}

	const { supplier, purchases, payments, movements, balance, products } = detail;
	const owes = balance.balance > 0;

	const movementButtons = (
		<>
			<button type="button" onClick={() => openModal({ kind: "purchase" })} className={buttonStyles.secondary}>
				<Plus aria-hidden="true" className="size-4" />
				Compra
			</button>
			<button
				type="button"
				disabled={!owes}
				onClick={() => openModal({ kind: "payment" })}
				className={buttonStyles.secondary}
			>
				<DollarSign aria-hidden="true" className="size-4" />
				Pago
			</button>
		</>
	);

	return (
		<div className="space-y-6">
			<a href="/proveedores" className={`${linkStyles} inline-flex items-center gap-2`}>
				<ArrowLeft aria-hidden="true" className="size-4" />
				Proveedores
			</a>

			<ViewHeader
				title={supplier.name}
				subtitle={`${formatSupplierCode(supplier.number)} · ${supplier.contact?.toUpperCase() ?? "SIN PERSONA DE CONTACTO"}`}
				actions={
					<>
						<button type="button" onClick={() => openModal({ kind: "edit" })} className={buttonStyles.secondary}>
							<Pencil aria-hidden="true" className="size-4" />
							Editar
						</button>
						<button type="button" onClick={() => openModal({ kind: "purchase" })} className={buttonStyles.primary}>
							<Plus aria-hidden="true" className="size-4" />
							Compra/Inversión
						</button>
						<button
							type="button"
							onClick={() => openModal({ kind: "delete" })}
							aria-label="Eliminar proveedor"
							title="Eliminar proveedor"
							className={buttonStyles.secondary}
						>
							<Trash2 aria-hidden="true" className="size-4" />
						</button>
					</>
				}
			/>

			<SupplierDetailSummary balance={balance} movementCount={movements.length} />

			<DetailLayout
				aside={
					<>
						<SupplierBalancePanel
							balance={balance.balance}
							onPay={() => openModal({ kind: "payment" })}
						/>
						<SupplierContactPanel supplier={supplier} />
					</>
				}
			>
				<Section title="Movimientos" actions={movementButtons}>
					{movements.length === 0 ? (
						<EmptyState Icon={ArrowLeftRight} message="Aún no hay movimientos" actions={movementButtons} />
					) : (
						<SupplierMovementsTable movements={movements} onDelete={view.askDeleteMovement} />
					)}
				</Section>
			</DetailLayout>

			{modal?.kind === "edit" && (
				<SupplierModal supplier={supplier} onClose={closeModal} onSave={view.saveSupplier} />
			)}
			{modal?.kind === "purchase" && (
				<PurchaseModal
					supplier={supplier}
					products={products}
					onClose={closeModal}
					onSave={(form) => view.registerPurchase(supplier, form)}
				/>
			)}
			{modal?.kind === "payment" && (
				<PaymentModal
					supplier={supplier}
					balance={balance.balance}
					onClose={closeModal}
					onSave={(form) => view.registerPayment(supplier, form)}
				/>
			)}
			{modal?.kind === "delete" && (
				<ConfirmDialog
					title="Eliminar proveedor"
					message={`Se eliminarán el proveedor, ${purchases.length} compra(s) y ${payments.length} pago(s). Los egresos ya pagados se conservan en Ingresos y Egresos para no alterar Bancos. Esta acción no se puede deshacer.`}
					onCancel={closeModal}
					onConfirm={view.confirmDeleteSupplier}
				/>
			)}
			{modal?.kind === "delete-movement" && (
				<SupplierMovementConfirm
					movement={modal.movement}
					onCancel={closeModal}
					onConfirm={() => view.confirmDeleteMovement(modal.movement)}
				/>
			)}
		</div>
	);
}
