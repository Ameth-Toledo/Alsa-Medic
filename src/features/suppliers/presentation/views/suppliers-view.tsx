"use client";

import { Plus, SearchX, ShoppingCart, Truck, Wallet } from "lucide-react";
import { useState } from "react";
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
import type { Supplier } from "../../domain/models/supplier";
import {
	filterSuppliers,
	getSupplierBalance,
	getTotalPayable,
} from "../../domain/supplier-rules";
import SupplierModal from "../components/supplier-modal";
import SuppliersTable from "../components/suppliers-table";
import { useSuppliers } from "../viewmodels/use-suppliers";

export default function SuppliersView() {
	const { data, error, isLoading, retry, saveSupplier } = useSuppliers();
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
			return <ErrorState message={error ?? ""} onRetry={retry} />;
		}

		const { suppliers, purchases, payments } = data;
		const filtered = filterSuppliers(suppliers, query);
		const balances = suppliers.map((supplier) =>
			getSupplierBalance(supplier.id, purchases, payments),
		);
		const totals = {
			invested: balances.reduce((sum, item) => sum + item.invested, 0),
			payable: getTotalPayable(balances.map((item) => item.balance)),
		};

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
							value: formatAmount(totals.invested),
							detail: "Acumulado",
							Icon: ShoppingCart,
						},
						{
							label: "Total por pagar",
							value: formatAmount(totals.payable),
							detail: "Les debemos",
							Icon: Wallet,
							tone: totals.payable > 0 ? "negative" : "neutral",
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
