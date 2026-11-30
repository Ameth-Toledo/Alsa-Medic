"use client";

import {
	ArrowDown,
	ArrowLeftRight,
	ArrowUp,
	SearchX,
	Wallet,
} from "lucide-react";
import { useState } from "react";
import { toIsoDate } from "../../../../core/lib/format-date";
import { formatAmount } from "../../../../core/lib/format-amount";
import { formatSignedAmount } from "../../../../core/lib/format-signed-amount";
import ConfirmDialog from "../../../../shared/components/kit/confirm-dialog";
import DownloadButton from "../../../../shared/components/kit/download-button";
import {
	EmptyState,
	ErrorState,
	LoadingState,
} from "../../../../shared/components/kit/data-states";
import Pagination from "../../../../shared/components/kit/pagination";
import SegmentedControl from "../../../../shared/components/kit/segmented-control";
import {
	buttonStyles,
	linkStyles,
} from "../../../../shared/components/kit/styles";
import { SummaryGrid } from "../../../../shared/components/kit/summary-card";
import ViewHeader from "../../../../shared/components/kit/view-header";
import type { PeriodFilter } from "../../domain/models/period-filter";
import type { Transaction } from "../../domain/models/transaction";
import type { TransactionFilters } from "../../domain/models/transaction-filters";
import {
	emptyTransactionFilters,
	filterTransactions,
	getFilterCategories,
} from "../../domain/transaction-filters";
import { getTotals } from "../../domain/transaction-rules";
import TransactionModal from "../components/transaction-modal";
import TransactionsTable from "../components/transactions-table";
import { downloadCsv } from "../export/download-csv";
import { buildTransactionsCsv } from "../export/transactions-csv";
import { useTransactions } from "../viewmodels/use-transactions";
import type { ModalState } from "../models/transaction-modal-state";

const PAGE_SIZE = 10;

const typeOptions: { value: TransactionFilters["type"]; label: string }[] = [
	{ value: "Todos", label: "Todos" },
	{ value: "Ingreso", label: "Ingresos" },
	{ value: "Egreso", label: "Egresos" },
];

const periodOptions: { value: PeriodFilter; label: string }[] = [
	{ value: "all", label: "Histórico" },
	{ value: "month", label: "Este mes" },
	{ value: "year", label: "Este año" },
];

const selectStyles =
	"h-9 min-w-40 max-w-full flex-1 rounded-lg border border-border bg-background px-3 text-xs text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring sm:flex-none";

export default function TransactionsView() {
	const {
		data,
		error,
		isLoading,
		retry,
		saveTransaction,
		deleteTransaction,
	} = useTransactions();
	const [filters, setFilters] = useState(emptyTransactionFilters);
	const [page, setPage] = useState(1);
	const [modal, setModal] = useState<ModalState>(null);
	const [toDelete, setToDelete] = useState<Transaction | null>(null);

	const updateFilters = (patch: Partial<TransactionFilters>) => {
		setFilters((current) => ({ ...current, ...patch }));
		setPage(1);
	};

	const clearFilters = () => updateFilters(emptyTransactionFilters);

	const actions = (
		<>
			<button type="button" onClick={() => setModal({ type: "Egreso" })} className={buttonStyles.secondary}>
				<ArrowDown aria-hidden="true" className="size-4" />
				Egreso
			</button>
			<button type="button" onClick={() => setModal({ type: "Ingreso" })} className={buttonStyles.primary}>
				<ArrowUp aria-hidden="true" className="size-4" />
				Ingreso
			</button>
		</>
	);

	const renderContent = () => {
		if (isLoading) return <LoadingState label="Cargando movimientos…" />;
		if (error || !data) {
			return <ErrorState message={error ?? ""} onRetry={retry} />;
		}

		const { transactions, projects } = data;
		const today = toIsoDate(new Date());
		const filtered = filterTransactions(transactions, filters, today);
		const { income, expense, balance } = getTotals(filtered);
		const currentPage = Math.min(
			page,
			Math.max(1, Math.ceil(filtered.length / PAGE_SIZE)),
		);
		const hasFilters =
			JSON.stringify(filters) !== JSON.stringify(emptyTransactionFilters);

		return (
			<>
				<SummaryGrid
					cards={[
						{ label: "Ingresos", value: formatAmount(income), detail: "En el filtro actual", Icon: ArrowUp, tone: "positive" },
						{ label: "Egresos", value: formatAmount(expense), detail: "En el filtro actual", Icon: ArrowDown, tone: "negative" },
						{
							label: "Balance",
							value: formatSignedAmount(balance),
							detail: balance > 0 ? "Positivo" : balance < 0 ? "Negativo" : "En equilibrio",
							Icon: Wallet,
							tone: balance > 0 ? "positive" : balance < 0 ? "negative" : "neutral",
						},
					]}
				/>

				<div className="overflow-hidden rounded-xl border border-border bg-background">
					{transactions.length === 0 ? (
						<EmptyState
							Icon={ArrowLeftRight}
							message="Aún no hay movimientos"
							actions={actions}
						/>
					) : (
						<>
							<div className="flex flex-wrap items-center gap-3 border-b border-border p-4">
								<SegmentedControl
									label="Filtrar por tipo"
									options={typeOptions}
									value={filters.type}
									onChange={(type) => updateFilters({ type, category: "" })}
								/>
								<SegmentedControl
									label="Filtrar por periodo"
									options={periodOptions}
									value={filters.period}
									onChange={(period) => updateFilters({ period })}
								/>
								<select
									aria-label="Filtrar por categoría"
									value={filters.category}
									onChange={(event) => updateFilters({ category: event.target.value })}
									className={selectStyles}
								>
									<option value="">Todas las categorías</option>
									{getFilterCategories(transactions, filters.type).map((category) => (
										<option key={category}>{category}</option>
									))}
								</select>
								<select
									aria-label="Filtrar por proyecto"
									value={filters.projectId}
									onChange={(event) => updateFilters({ projectId: event.target.value })}
									className={`${selectStyles} sm:max-w-48`}
								>
									<option value="">Todos los proyectos</option>
									{projects.map((project) => (
										<option key={project.id} value={project.id}>
											{project.name}
										</option>
									))}
								</select>
								{hasFilters && (
									<button type="button" onClick={clearFilters} className={linkStyles}>
										✕ Limpiar filtros
									</button>
								)}
								<div className="ml-auto">
									{/* La clave reinicia el botón cuando cambian los filtros. */}
									<DownloadButton
										key={JSON.stringify(filters)}
										label="CSV"
										description="Descargar en CSV los movimientos del filtro actual"
										disabled={filtered.length === 0}
										onDownload={() =>
											downloadCsv(
												`movimientos-${today}.csv`,
												buildTransactionsCsv(filtered, projects),
											)
										}
									/>
								</div>
							</div>

							{filtered.length === 0 ? (
								<EmptyState
									Icon={SearchX}
									message="No hay movimientos con estos filtros"
									actions={
										<button type="button" onClick={clearFilters} className={buttonStyles.secondary}>
											Limpiar filtros
										</button>
									}
								/>
							) : (
								<>
									<TransactionsTable
										transactions={filtered.slice(
											(currentPage - 1) * PAGE_SIZE,
											currentPage * PAGE_SIZE,
										)}
										projects={projects}
										onEdit={(transaction) =>
											setModal({ type: transaction.type, transaction })
										}
										onDelete={setToDelete}
									/>
									<Pagination
										page={currentPage}
										pageSize={PAGE_SIZE}
										total={filtered.length}
										onChange={setPage}
									/>
								</>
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
				title="Ingresos y Egresos"
				subtitle="Libro de movimientos financieros"
				actions={actions}
			/>
			{renderContent()}
			{modal && data && (
				<TransactionModal
					initialType={modal.type}
					transaction={modal.transaction}
					projects={data.projects}
					onClose={() => setModal(null)}
					onSave={(form) => saveTransaction(form, modal.transaction)}
				/>
			)}
			{toDelete && (
				<ConfirmDialog
					title="Eliminar movimiento"
					message="El movimiento se eliminará y cambiarán Bancos y los totales. Esta acción no se puede deshacer."
					onCancel={() => setToDelete(null)}
					onConfirm={() => {
						deleteTransaction(toDelete);
						setToDelete(null);
					}}
				/>
			)}
		</div>
	);
}
