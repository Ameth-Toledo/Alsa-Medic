"use client";

import { notifyDataChanged } from "../../../../shared/hooks/data-events";
import { useRemoteData } from "../../../../shared/hooks/use-remote-data";
import { getProjectOptionsUseCase } from "../../../projects/di/project-use-cases";
import {
	deleteInventoryProductUseCase,
	getInventoryOverviewUseCase,
	registerInventoryMovementUseCase,
	saveInventoryProductUseCase,
} from "../../di/inventory-use-cases";
import type { InventoryMovementForm } from "../../domain/models/inventory-movement-form";
import type { InventoryProduct } from "../../domain/models/inventory-product";
import type { InventoryProductForm } from "../../domain/models/inventory-product-form";
import type { InventoryViewData } from "../models/inventory-view-data";

async function loadInventory(): Promise<InventoryViewData> {
	const [overview, projects] = await Promise.all([
		getInventoryOverviewUseCase.execute(),
		getProjectOptionsUseCase.execute(),
	]);

	return { ...overview, projects };
}

export function useInventory() {
	const { data, error, isLoading, reload, retry } = useRemoteData(loadInventory, "No se pudo cargar el inventario.");

	/** Las tres acciones lanzan el error de la API para que el formulario o el diálogo lo muestren. */
	const refresh = async () => {
		await reload();
		notifyDataChanged();
	};

	const saveProduct = async (form: InventoryProductForm, current?: InventoryProduct) => {
		await saveInventoryProductUseCase.execute(form, current);
		await refresh();
	};

	const deleteProduct = async (productId: string) => {
		await deleteInventoryProductUseCase.execute(productId);
		await refresh();
	};

	const registerMovement = async (product: InventoryProduct, form: InventoryMovementForm) => {
		await registerInventoryMovementUseCase.execute(product, form);
		await refresh();
	};

	return { data, error, isLoading, retry, saveProduct, deleteProduct, registerMovement };
}
