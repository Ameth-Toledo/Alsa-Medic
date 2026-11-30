"use client";

import {
	ArrowLeft,
	ArrowLeftRight,
	Check,
	CircleCheck,
	DollarSign,
	Pencil,
	Plus,
	ShoppingCart,
	Trash2,
	TriangleAlert,
	Wallet,
} from "lucide-react";
import { useState } from "react";
import { formatAmount } from "../../../../core/lib/format-amount";
import ConfirmDialog from "../../../../shared/components/kit/confirm-dialog";
import {
	EmptyState,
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
import {
	buttonStyles,
	linkStyles,
	toneStyles,
} from "../../../../shared/components/kit/styles";
import { SummaryGrid } from "../../../../shared/components/kit/summary-card";
import ViewHeader from "../../../../shared/components/kit/view-header";
import { useQueryParam } from "../../../../shared/hooks/use-query-param";
import { useBreadcrumb } from "../../../../shared/navigation/presentation/breadcrumb-store";
import {
	formatSupplierCode,
	getSupplierBalance,
} from "../../domain/supplier-rules";
import { canDeletePurchase } from "../../domain/can-delete-purchase";
import PaymentModal from "../components/payment-modal";
import PurchaseModal from "../components/purchase-modal";
import SupplierModal from "../components/supplier-modal";
import SupplierMovementsTable from "../components/supplier-movements-table";
import type { SupplierDetailModalState } from "../models/supplier-detail-modal-state";
import type { SupplierDetailViewProps } from "../models/supplier-detail-view-props";
import type { SupplierMovement } from "../models/supplier-movement";
import { useSupplierDetail } from "../viewmodels/use-supplier-detail";

export default function SupplierDetailView({ ledgerActions }: SupplierDetailViewProps) {
	const supplierId = useQueryParam("id");
	const detail = useSupplierDetail(ledgerActions);
	const { data, error, isLoading, retry } = detail;
	const [modal, setModal] = useState<SupplierDetailModalState>(null);
	const supplier = data?.suppliers.find((item) => item.id === supplierId);
	useBreadcrumb("Proveedores", "/proveedores", supplier?.name ?? null);

	if (error) return <ErrorState message={error} onRetry={retry} />;
	if (isLoading || !data || supplierId === undefined) {
		return <LoadingState label="Cargando proveedor…" />;
	}
	if (!supplier) {
		return (
			<NotFoundState
				title="No encontramos este proveedor"
				backHref="/proveedores"
				backLabel="Proveedores"
			/>
		);
	}

	const purchases = data.purchases.filter((item) => item.supplierId === supplier.id);
	const payments = data.payments.filter((item) => item.supplierId === supplier.id);
	const { invested, paid, balance } = getSupplierBalance(supplier.id, purchases, payments);
	const owes = balance > 0;
	const movements: SupplierMovement[] = [
		...payments.map((record) => ({ kind: "payment" as const, record })),
		...purchases.map((record) => ({ kind: "purchase" as const, record })),
	].sort((a, b) => b.record.date.localeCompare(a.record.date));
	const close = () => setModal(null);

	const movementButtons = (
		<>
			<button type="button" onClick={() => setModal({ kind: "purchase" })} className={buttonStyles.secondary}>
				<Plus aria-hidden="true" className="size-4" />
				Compra
			</button>
			<button
				type="button"
				disabled={!owes}
				onClick={() => setModal({ kind: "payment" })}
				className={buttonStyles.secondary}
			>
				<DollarSign aria-hidden="true" className="size-4" />
				Pago
			</button>
		</>
	);

	const renderMovementConfirm = (movement: SupplierMovement) => {
		const isPurchase = movement.kind === "purchase";
		const blocked =
			movement.kind === "purchase" &&
			!canDeletePurchase(movement.record, purchases, payments);

		return (
			<ConfirmDialog
				title={
					blocked
						? "No se puede eliminar la compra"
						: `Eliminar ${isPurchase ? "compra" : "pago"}`
				}
				message={
					blocked
						? "Los pagos registrados superarían lo comprado. Elimina primero el pago correspondiente."
						: isPurchase
							? "Bajarán lo invertido y el saldo. La existencia en Inventario no cambia automáticamente."
							: "El saldo por pagar subirá y también se eliminará su egreso en Ingresos y Egresos."
				}
				blocked={blocked}
				onCancel={close}
				onConfirm={() => {
					if (movement.kind === "purchase") detail.deletePurchase(movement.record);
					else detail.deletePayment(movement.record);
					close();
				}}
			/>
		);
	};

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
						<button type="button" onClick={() => setModal({ kind: "edit" })} className={buttonStyles.secondary}>
							<Pencil aria-hidden="true" className="size-4" />
							Editar
						</button>
						<button type="button" onClick={() => setModal({ kind: "purchase" })} className={buttonStyles.primary}>
							<Plus aria-hidden="true" className="size-4" />
							Compra/Inversión
						</button>
						<button
							type="button"
							onClick={() => setModal({ kind: "delete" })}
							aria-label="Eliminar proveedor"
							title="Eliminar proveedor"
							className={buttonStyles.secondary}
						>
							<Trash2 aria-hidden="true" className="size-4" />
						</button>
					</>
				}
			/>

			<SummaryGrid
				columns={3}
				cards={[
					{ label: "Invertido/Comprado", value: formatAmount(invested), detail: "Acumulado", Icon: ShoppingCart },
					{ label: "Pagado", value: formatAmount(paid), detail: "Abonado al proveedor", Icon: CircleCheck, tone: "positive" },
					{ label: "Saldo (debemos)", value: formatAmount(balance), detail: owes ? "Por pagar" : "Al corriente", Icon: Wallet, tone: owes ? "negative" : "neutral" },
					{ label: "Movimientos", value: String(movements.length), detail: "Compras y pagos", Icon: ArrowLeftRight },
				]}
			/>

			<DetailLayout
				aside={
					<>
						<SidePanel title="Saldo por pagar">
							<p className={`break-words text-3xl font-bold tabular-nums ${owes ? toneStyles.negative : toneStyles.positive}`}>
								{formatAmount(balance)}
							</p>
							{owes ? (
								<>
									<p className={`flex gap-2 text-xs ${toneStyles.negative}`}>
										<TriangleAlert aria-hidden="true" className="size-4 shrink-0" />
										Le debes {formatAmount(balance)} a este proveedor.
									</p>
									<button type="button" onClick={() => setModal({ kind: "payment" })} className={buttonStyles.primary}>
										$ Pagar ahora
									</button>
								</>
							) : (
								<p className={`flex gap-2 text-xs ${toneStyles.positive}`}>
									<Check aria-hidden="true" className="size-4 shrink-0" />
									No le debes nada a este proveedor.
								</p>
							)}
						</SidePanel>
						<SidePanel title="Datos de contacto">
							<KeyValueList
								items={[
									{ label: "Teléfono", value: supplier.phone ?? "—" },
									{ label: "Correo", value: supplier.email ?? "—" },
									{ label: "RFC", value: supplier.rfc ?? "—" },
									...(supplier.address ? [{ label: "Dirección", value: supplier.address }] : []),
									...(supplier.notes ? [{ label: "Notas", value: supplier.notes }] : []),
								]}
							/>
						</SidePanel>
					</>
				}
			>
				<Section title="Movimientos" actions={movementButtons}>
					{movements.length === 0 ? (
						<EmptyState Icon={ArrowLeftRight} message="Aún no hay movimientos" actions={movementButtons} />
					) : (
						<SupplierMovementsTable
							movements={movements}
							onDelete={(movement) => setModal({ kind: "delete-movement", movement })}
						/>
					)}
				</Section>
			</DetailLayout>

			{modal?.kind === "edit" && (
				<SupplierModal supplier={supplier} onClose={close} onSave={detail.saveSupplier} />
			)}
			{modal?.kind === "purchase" && (
				<PurchaseModal
					supplier={supplier}
					products={data.products}
					onClose={close}
					onSave={(form) => detail.registerPurchase(supplier, form)}
				/>
			)}
			{modal?.kind === "payment" && (
				<PaymentModal
					supplier={supplier}
					balance={balance}
					onClose={close}
					onSave={(form) => detail.registerPayment(supplier, form)}
				/>
			)}
			{modal?.kind === "delete" && (
				<ConfirmDialog
					title="Eliminar proveedor"
					message={`Se eliminarán el proveedor, ${purchases.length} compra(s) y ${payments.length} pago(s). Los egresos ya pagados se conservan en Ingresos y Egresos para no alterar Bancos. Esta acción no se puede deshacer.`}
					onCancel={close}
					onConfirm={() => {
						detail.deleteSupplier(supplier.id);
						window.location.assign("/proveedores");
					}}
				/>
			)}
			{modal?.kind === "delete-movement" && renderMovementConfirm(modal.movement)}
		</div>
	);
}
