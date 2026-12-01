"use client";

import { useMemo, useState } from "react";
import { getInitials } from "../../../../core/lib/text";
import { filterSuppliers } from "../../domain/filter-suppliers";
import type { Supplier } from "../../domain/models/supplier";
import type { SupplierModalState } from "../models/supplier-modal-state";
import type { SupplierRow } from "../models/supplier-row";
import { useSuppliers } from "./use-suppliers";

/** Estado de la pantalla: búsqueda, modal y filas listas para pintar. */
export function useSuppliersView() {
	const { data, error, isLoading, retry, saveSupplier } = useSuppliers();
	const [query, setQuery] = useState("");
	const [modal, setModal] = useState<SupplierModalState>(null);

	// Ordenar por nombre es parte de cómo se muestra la lista.
	const rows = useMemo<SupplierRow[]>(
		() =>
			data
				? filterSuppliers(data.suppliers, query)
						.sort((a, b) => a.name.localeCompare(b.name, "es"))
						.map((supplier) => ({
							...data.balances[supplier.id],
							supplier,
							initials: getInitials(supplier.name),
						}))
				: [],
		[data, query],
	);

	return {
		summary: data?.summary,
		error,
		isLoading,
		retry,
		saveSupplier,
		query,
		rows,
		modal,
		search: setQuery,
		clearSearch: () => setQuery(""),
		openCreate: () => setModal({}),
		openEdit: (supplier: Supplier) => setModal({ supplier }),
		closeModal: () => setModal(null),
	};
}
