"use client";

import { Plus, SearchX, ShoppingCart, Truck, Wallet } from "lucide-react";
import { useState } from "react";
import { formatMoney } from "../../../../core/lib/format-money";
import {
	EmptyState,
	ErrorState,
	LoadingState,
} from "../../../../shared/components/kit/data-states";
import SearchField from "../../../../shared/components/kit/search-field";
import { buttonStyles } from "../../../../shared/components/kit/styles";
import { SummaryGrid } from "../../../../shared/components/kit/summary-card";
import ViewHeader from "../../../../shared/components/kit/view-header";
import type { Supplier } from "../../domain/models/supplier";
import {
	filterSuppliers,
	getSupplierBalance,
} from "../../domain/supplier-rules";
import SupplierModal from "../components/supplier-modal";
import SuppliersTable from "../components/suppliers-table";
import { useSuppliers } from "../viewmodels/use-suppliers";

export default function SuppliersView() {
	const { data, error, isLoading, reload, saveSupplier } = useSuppliers();
	const [query, setQuery] = useState("");
	const [modal, setModal] = useState<{ supplier?: Supplier } | null>(null);

	const newButton = (label: string) => (
		<button type="button" onClick={() => setModal({})} className={buttonStyles.primary}>
			<Plus aria-hidden="true" className="size-4" />
			{label}
		</button>
	);

	const renderContent = () => {
		if (isLoading) return <LoadingState label="Cargando proveedores…" />;
		if (error || !data) {
			return <ErrorState message={error ?? ""} onRetry={reload} />;
		}

		const { suppliers, purchases, payments } = data;
		const filtered = filterSuppliers(suppliers, query);
		const totals = suppliers.reduce(
			(sum, supplier) => {
				const item = getSupplierBalance(supplier.id, purchases, payments);
				return {
					invested: sum.invested + item.invested,
					balance: sum.balance + item.balance,
				};
			},
			{ invested: 0, balance: 0 },
		);

		return (
			<>
				<SummaryGrid
					cards={[
						{
							label: "Proveedores",
							value: String(suppliers.length),
							Icon: Truck,
						},
						{
							label: "Total invertido/comprado",
							value: formatMoney(totals.invested),
							detail: "Acumulado",
							Icon: ShoppingCart,
						},
						{
							label: "Total por pagar",
							value: formatMoney(totals.balance),
							detail: "Les debemos",
							Icon: Wallet,
							tone: totals.balance > 0 ? "negative" : "neutral",
						},
					]}
				/>

				<div className="overflow-hidden rounded-xl border border-border bg-background">
					{suppliers.length === 0 ? (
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
									onChange={setQuery}
									placeholder="Buscar proveedor…"
								/>
							</div>
							{filtered.length === 0 ? (
								<EmptyState
									Icon={SearchX}
									message="No hay resultados con esta búsqueda"
									actions={
										<button
											type="button"
											onClick={() => setQuery("")}
											className={buttonStyles.secondary}
										>
											Limpiar búsqueda
										</button>
									}
								/>
							) : (
								<SuppliersTable
									suppliers={filtered}
									purchases={purchases}
									payments={payments}
									onEdit={(supplier) => setModal({ supplier })}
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
				title="Proveedores"
				subtitle="Controla compras, inversiones y lo que les debes"
				actions={newButton("Nuevo proveedor")}
			/>
			{renderContent()}
			{modal && (
				<SupplierModal
					supplier={modal.supplier}
					onClose={() => setModal(null)}
					onSave={saveSupplier}
				/>
			)}
		</div>
	);
}
