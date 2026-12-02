"use client";

import { notifyDataChanged } from "../../../../shared/hooks/data-events";
import { useLocalData } from "../../../../shared/hooks/use-local-data";
import { getProjectsOverviewUseCase } from "../../../projects/di/project-use-cases";
import {
	deleteInventoryProductUseCase,
	getInventoryOverviewUseCase,
	registerInventoryMovementUseCase,
	saveInventoryProductUseCase,
} from "../../di/inventory-use-cases";
import type { InventoryMovementForm } from "../../domain/models/inventory-movement-form";
import type { InventoryProductForm } from "../../domain/models/inventory-product-form";
import type { InventoryProduct } from "../../domain/models/inventory-product";
import type { InventoryViewData } from "../models/inventory-view-data";

function loadInventory(): InventoryViewData {
	const overview = getInventoryOverviewUseCase.execute();
	const projects = getProjectsOverviewUseCase
		.execute()
		.projects.map(({ id, name }) => ({ id, name }));

	return { ...overview, projects };
}

export function useInventory() {
	const { data, error, isLoading, reload, retry } = useLocalData(
		loadInventory,
		"No se pudo cargar el inventario.",
	);

	const saveProduct = (
		form: InventoryProductForm,
		current?: InventoryProduct,
	) => {
		saveInventoryProductUseCase.execute(form, current);
		reload();
		notifyDataChanged();
	};

	const deleteProduct = (productId: string) => {
		deleteInventoryProductUseCase.execute(productId);
		reload();
		notifyDataChanged();
	};

	const registerMovement = (
		product: InventoryProduct,
		form: InventoryMovementForm,
	) => {
		registerInventoryMovementUseCase.execute(product, form);
		reload();
		notifyDataChanged();
	};

	return {
		data,
		error,
		isLoading,
		retry,
		saveProduct,
		deleteProduct,
		registerMovement,
	};
}
