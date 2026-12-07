"use client";

import {
	ArrowLeftRight,
	Boxes,
	DollarSign,
	Plus,
	SearchX,
	TrendingUp,
	TriangleAlert,
	Wallet,
} from "lucide-react";
import { formatAmount } from "../../../../core/lib/format-amount";
import {
	EmptyState,
	ErrorState,
	LoadingState,
} from "../../../../shared/components/kit/data-states";
import SearchField from "../../../../shared/components/kit/search-field";
import SegmentedControl from "../../../../shared/components/kit/segmented-control";
import { buttonStyles } from "../../../../shared/components/kit/styles";
import { SummaryGrid } from "../../../../shared/components/kit/summary-card";
import ViewHeader from "../../../../shared/components/kit/view-header";
import InventoryDeleteModal from "../components/inventory-delete-modal";
import InventoryMovementModal from "../components/inventory-movement-modal";
import InventoryMovementsTable from "../components/inventory-movements-table";
import InventoryProductModal from "../components/inventory-product-modal";
import InventoryProductsTable from "../components/inventory-products-table";
import { inventoryTabOptions } from "../models/inventory-tab-options";
import { useInventoryView } from "../viewmodels/use-inventory-view";

export default function InventoryView() {
	const {
		data,
		error,
		isLoading,
		retry,
		saveProduct,
		registerMovement,
		tab,
		query,
		productRows,
		movementRows,
		productModal,
		isProductOpen,
		movementModal,
		isMovementOpen,
		deleteModal,
		hasProducts,
		hasMovements,
		changeTab,
		search,
		clearSearch,
		openCreateProduct,
		openEditProduct,
		closeProductModal,
		openMovement,
		closeMovementModal,
		openDelete,
		closeDelete,
		confirmDelete,
	} = useInventoryView();

	const newButton = (label: string) => (
		<button type="button" onClick={openCreateProduct} className={buttonStyles.primary}>
			<Plus aria-hidden="true" className="size-4" />
			{label}
		</button>
	);

	const renderContent = () => {
		if (isLoading) return <LoadingState label="Cargando inventario…" />;
		if (error || !data) {
			return <ErrorState message={error ?? ""} onRetry={retry} />;
		}

		const { summary } = data;

		return (
			<>
				<SummaryGrid
					cards={[
						{
							label: "Productos",
							value: String(summary.count),
							detail: `${summary.lowStock} en stock bajo`,
							Icon: Boxes,
						},
						{
							label: "Venta potencial",
							value: formatAmount(summary.potentialSale),
							detail: "Si se vende todo",
							Icon: DollarSign,
						},
						{
							label: "Ganancia esperada",
							value: formatAmount(summary.expectedProfit),
							detail: "Utilidad proyectada",
							Icon: TrendingUp,
						},
						{
							label: "Inversión (a costo)",
							value: formatAmount(summary.investment),
							detail: "Capital en existencias",
							Icon: Wallet,
						},
						{
							label: "Stock bajo",
							value: String(summary.lowStock),
							detail:
								summary.lowStock > 0
									? "Requieren reposición"
									: "Todo en orden",
							Icon: TriangleAlert,
							tone: summary.lowStock > 0 ? "negative" : "neutral",
							emphasis: summary.lowStock > 0,
						},
					]}
				/>

				<div className="overflow-hidden rounded-xl border border-border bg-background">
					<div className="flex flex-col gap-3 border-b border-border p-4 sm:flex-row sm:items-center sm:justify-between">
						<SegmentedControl
							label="Vista de inventario"
							options={inventoryTabOptions}
							value={tab}
							onChange={changeTab}
						/>
						<SearchField
							value={query}
							onChange={search}
							placeholder={
								tab === "products"
									? "Buscar por nombre, SKU o proyecto…"
									: "Buscar por producto o detalle…"
							}
						/>
					</div>

					{tab === "products" ? (
						!hasProducts ? (
							<EmptyState
								Icon={Boxes}
								message="Aún no hay productos registrados"
								actions={newButton("Crear primer producto")}
							/>
						) : productRows.length === 0 ? (
							<EmptyState
								Icon={SearchX}
								message="No hay productos con esta búsqueda"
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
							<InventoryProductsTable
								rows={productRows}
								onMovement={openMovement}
								onEdit={openEditProduct}
								onDelete={openDelete}
							/>
						)
					) : !hasMovements ? (
						<EmptyState
							Icon={ArrowLeftRight}
							message="Aún no hay movimientos registrados"
						/>
					) : movementRows.length === 0 ? (
						<EmptyState
							Icon={SearchX}
							message="No hay movimientos con esta búsqueda"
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
						<InventoryMovementsTable rows={movementRows} />
					)}
				</div>
			</>
		);
	};

	return (
		<div className="space-y-6">
			<ViewHeader
				title="Inventario"
				subtitle="Control de existencias y ganancia esperada de tus mercancías"
				actions={newButton("Nuevo producto")}
			/>
			{renderContent()}
			<InventoryProductModal
				open={isProductOpen}
				product={productModal?.product}
				products={data?.products ?? []}
				projects={data?.projects ?? []}
				onClose={closeProductModal}
				onSave={saveProduct}
			/>
			<InventoryMovementModal
				open={isMovementOpen}
				product={movementModal?.product}
				initialType={movementModal?.type ?? "Entrada"}
				onClose={closeMovementModal}
				onSave={async (form) => {
					if (movementModal) await registerMovement(movementModal.product, form);
				}}
			/>
			{deleteModal && (
				<InventoryDeleteModal
					product={deleteModal.product}
					onClose={closeDelete}
					onConfirm={confirmDelete}
				/>
			)}
		</div>
	);
}
