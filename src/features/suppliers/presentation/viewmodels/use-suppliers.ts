"use client";

import { notifyDataChanged } from "../../../../shared/hooks/data-events";
import { useLocalData } from "../../../../shared/hooks/use-local-data";
import {
	getSuppliersOverviewUseCase,
	saveSupplierUseCase,
} from "../../di/supplier-use-cases";
import type { Supplier } from "../../domain/models/supplier";
import type { SupplierForm } from "../../domain/models/supplier-form";

function loadSuppliers() {
	return getSuppliersOverviewUseCase.execute();
}

/** Datos de Proveedores: carga y guardado. */
export function useSuppliers() {
	const { data, error, isLoading, reload, retry } = useLocalData(
		loadSuppliers,
		"No se pudieron cargar los proveedores.",
	);

	const saveSupplier = (form: SupplierForm, current?: Supplier) => {
		saveSupplierUseCase.execute(form, current);
		reload();
		notifyDataChanged();
	};

	return { data, error, isLoading, retry, saveSupplier };
}
