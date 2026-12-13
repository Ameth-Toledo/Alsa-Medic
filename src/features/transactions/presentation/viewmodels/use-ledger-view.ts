"use client";

import { useMemo, useState } from "react";
import { notifyDataChanged } from "../../../../shared/hooks/data-events";
import { toIsoDate } from "../../../../core/lib/format-date";
import { emptyTransactionFilters } from "../../domain/empty-transaction-filters";
import { filterTransactions } from "../../domain/filter-transactions";
import { getFilterCategories } from "../../domain/get-filter-categories";
import { getTransactionCode } from "../../domain/get-transaction-code";
import { getTransactionTotals } from "../../domain/get-transaction-totals";
import type { Transaction } from "../../domain/models/transaction";
import type { TransactionForm } from "../../domain/models/transaction-form";
import type { TransactionFilters } from "../../domain/models/transaction-filters";
import type { TransactionType } from "../../domain/models/transaction-type";
import { downloadCsv } from "../export/download-csv";
import { buildTransactionsCsv } from "../export/transactions-csv";
import type { TransactionModalState } from "../models/transaction-modal-state";
import type { TransactionRow } from "../models/transaction-row";
import { useLedger } from "./use-ledger";

export const LEDGER_PAGE_SIZE = 10;

/** Estado de la pantalla: filtros, página, modales y filas listas para pintar. */
export function useLedgerView() {
	const { data, error, isLoading, retry, reload, saveTransaction, deleteTransaction } =
		useLedger();
	const [filters, setFilters] = useState(emptyTransactionFilters);
	const [page, setPage] = useState(1);
	const [modal, setModal] = useState<TransactionModalState>(null);
	const [toDelete, setToDelete] = useState<Transaction | null>(null);
	const [paymentToEdit, setPaymentToEdit] = useState<Transaction | null>(null);

	const today = toIsoDate(new Date());
	const transactions = data?.transactions;
	const projects = data?.projects;
	const allCategories = data?.categories;

	const filtered = useMemo(
		() => (transactions ? filterTransactions(transactions, filters, today) : []),
		[transactions, filters, today],
	);
	const totals = useMemo(() => getTransactionTotals(filtered), [filtered]);
	const categories = useMemo(
		() => (transactions && allCategories ? getFilterCategories(allCategories, transactions, filters.type) : []),
		[transactions, allCategories, filters.type],
	);

	const currentPage = Math.min(
		page,
		Math.max(1, Math.ceil(filtered.length / LEDGER_PAGE_SIZE)),
	);
	const rows = useMemo<TransactionRow[]>(
		() =>
			filtered
				.slice((currentPage - 1) * LEDGER_PAGE_SIZE, currentPage * LEDGER_PAGE_SIZE)
				.map((transaction) => ({
					transaction,
					code: getTransactionCode(transaction),
					projectName:
						projects?.find((project) => project.id === transaction.projectId)?.name ??
						"—",
				})),
		[filtered, currentPage, projects],
	);

	const updateFilters = (patch: Partial<TransactionFilters>) => {
		setFilters((current) => ({ ...current, ...patch }));
		setPage(1);
	};

	return {
		error,
		isLoading,
		retry,
		isEmpty: !transactions || transactions.length === 0,
		projects: projects ?? [],
		formCategories: allCategories ?? [],
		categories,
		filters,
		hasFilters: JSON.stringify(filters) !== JSON.stringify(emptyTransactionFilters),
		totals,
		rows,
		total: filtered.length,
		page: currentPage,
		modal,
		toDelete,
		paymentToEdit,
		changePage: setPage,
		updateFilters,
		clearFilters: () => updateFilters(emptyTransactionFilters),
		exportCsv: () =>
			downloadCsv(`movimientos-${today}.csv`, buildTransactionsCsv(filtered, projects ?? [])),
		openCreate: (type: TransactionType) =>
			setModal({ type }),
		openEdit: (transaction: Transaction) =>
			setModal({ type: transaction.type, transaction }),
		closeModal: () => setModal(null),
		openPaymentEditor: setPaymentToEdit,
		closePaymentEditor: () => setPaymentToEdit(null),
		/** El abono ya se guardó en la API: se cierra el editor y se vuelve a leer el libro. */
		paymentSaved: async () => {
			setPaymentToEdit(null);
			await reload();
			notifyDataChanged();
		},
		save: (form: TransactionForm) =>
			saveTransaction(form, modal?.transaction),
		askDelete: setToDelete,
		cancelDelete: () => setToDelete(null),
		confirmDelete: async () => {
			if (!toDelete) return;
			await deleteTransaction(toDelete);
			setToDelete(null);
		},
	};
}
