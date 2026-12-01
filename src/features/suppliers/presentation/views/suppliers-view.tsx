"use client";

import { Plus, SearchX, ShoppingCart, Truck, Wallet } from "lucide-react";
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
import SupplierModal from "../components/supplier-modal";
import SuppliersTable from "../components/suppliers-table";
import { useSuppliersView } from "../viewmodels/use-suppliers-view";

export default function SuppliersView() {
	const {
		summary,
		error,
		isLoading,
		retry,
		saveSupplier,
		query,
		rows,
		modal,
		search,
		clearSearch,
		openCreate,
		openEdit,
		closeModal,
	} = useSuppliersView();

	const newButton = (label: string) => (
		<button type="button" onClick={openCreate} className={buttonStyles.primary}>
			<Plus aria-hidden="true" className="size-4" />
			{label}
		</button>
	);

	const renderContent = () => {
		if (isLoading) return <LoadingState label="Cargando proveedores…" />;
		if (error || !summary) {
			return <ErrorState message={error ?? ""} onRetry={retry} />;
		}

		return (
			<>
				<SummaryGrid
					cards={[
						{
							label: "Proveedores",
							value: String(summary.count),
							Icon: Truck,
						},
						{
							label: "Total invertido/comprado",
							value: formatAmount(summary.invested),
							detail: "Acumulado",
							Icon: ShoppingCart,
						},
						{
							label: "Total por pagar",
							value: formatAmount(summary.payable),
							detail: "Les debemos",
							Icon: Wallet,
							tone: summary.payable > 0 ? "negative" : "neutral",
						},
					]}
				/>

				<div className="overflow-hidden rounded-xl border border-border bg-background">
					{summary.count === 0 ? (
						<EmptyState
							Icon={Truck}
							message="Aún no hay proveedores"
							actions={newButton("Crear primer proveedor")}
						/>
					) : (
						<>
							<div className="border-b border-border p-4">
								<SearchField
									value={query}
									onChange={search}
									placeholder="Buscar proveedor…"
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
								<SuppliersTable rows={rows} onEdit={openEdit} />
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
				title="Proveedores"
				subtitle="Controla compras, inversiones y lo que les debes"
				actions={newButton("Nuevo proveedor")}
			/>
			{renderContent()}
			{modal && (
				<SupplierModal
					supplier={modal.supplier}
					onClose={closeModal}
					onSave={saveSupplier}
				/>
			)}
		</div>
	);
}
