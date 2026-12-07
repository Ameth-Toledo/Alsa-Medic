"use client";

import { notifyDataChanged } from "../../../../shared/hooks/data-events";
import { useRemoteData } from "../../../../shared/hooks/use-remote-data";
import { getSuppliersOverviewUseCase, saveSupplierUseCase } from "../../di/supplier-use-cases";
import type { Supplier } from "../../domain/models/supplier";
import type { SupplierForm } from "../../domain/models/supplier-form";

function loadSuppliers() {
	return getSuppliersOverviewUseCase.execute();
}

/** Datos de Proveedores: carga y guardado. */
export function useSuppliers() {
	const { data, error, isLoading, reload, retry } = useRemoteData(
		loadSuppliers,
		"No se pudieron cargar los proveedores.",
	);

	/** Lanza el error de la API para que el formulario lo muestre. */
	const saveSupplier = async (form: SupplierForm, current?: Supplier) => {
		await saveSupplierUseCase.execute(form, current);
		await reload();
		notifyDataChanged();
	};

	return { data, error, isLoading, retry, saveSupplier };
}
