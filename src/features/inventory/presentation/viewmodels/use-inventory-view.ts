"use client";

import { useMemo, useState } from "react";
import { formatDate } from "../../../../core/lib/format-date";
import { filterInventoryMovements } from "../../domain/filter-inventory-movements";
import { filterInventoryProducts } from "../../domain/filter-inventory-products";
import { getInventoryProductFigures } from "../../domain/get-inventory-product-figures";
import type { InventoryMovementType } from "../../domain/models/inventory-movement-type";
import type { InventoryProduct } from "../../domain/models/inventory-product";
import type { InventoryDeleteModalState } from "../models/inventory-delete-modal-state";
import type { InventoryMovementModalState } from "../models/inventory-movement-modal-state";
import type { InventoryMovementRow } from "../models/inventory-movement-row";
import type { InventoryProductModalState } from "../models/inventory-product-modal-state";
import type { InventoryProductRow } from "../models/inventory-product-row";
import type { InventoryTab } from "../models/inventory-tab";
import { useInventory } from "./use-inventory";

export function useInventoryView() {
	const {
		data,
		error,
		isLoading,
		retry,
		saveProduct,
		deleteProduct,
		registerMovement,
	} = useInventory();
	const [tab, setTab] = useState<InventoryTab>("products");
	const [query, setQuery] = useState("");
	const [productModal, setProductModal] =
		useState<InventoryProductModalState | null>(null);
	const [isProductOpen, setIsProductOpen] = useState(false);
	const [movementModal, setMovementModal] =
		useState<InventoryMovementModalState | null>(null);
	const [isMovementOpen, setIsMovementOpen] = useState(false);
	const [deleteModal, setDeleteModal] =
		useState<InventoryDeleteModalState | null>(null);

	const projectNames = useMemo(
		() =>
			Object.fromEntries(
				(data?.projects ?? []).map((project) => [project.id, project.name]),
			),
		[data],
	);

	const productNames = useMemo(
		() =>
			Object.fromEntries(
				(data?.products ?? []).map((product) => [product.id, product.name]),
			),
		[data],
	);

	const productRows = useMemo<InventoryProductRow[]>(
		() =>
			data
				? filterInventoryProducts(data.products, query, projectNames).map(
						(product) => ({
							...getInventoryProductFigures(product),
							product,
							projectName: product.projectId
								? projectNames[product.projectId]
								: undefined,
							isLowStock: product.stock <= product.minimumStock,
							isCostMissing: product.cost === 0,
						}),
					)
				: [],
		[data, projectNames, query],
	);

	const movementRows = useMemo<InventoryMovementRow[]>(
		() =>
			data
				? filterInventoryMovements(
						data.movements,
						query,
						productNames,
					).map((movement) => ({
						movement,
						productName: productNames[movement.productId] ?? "Producto eliminado",
						dateLabel: formatDate(movement.date),
						quantityLabel: `${movement.type === "Entrada" ? "+" : "-"}${movement.quantity}`,
						detail: movement.saleFolio
							? `Venta ${movement.saleFolio}`
							: movement.note || "—",
						saleHref: movement.saleFolio
							? `/ventas/detalle?folio=${encodeURIComponent(movement.saleFolio)}`
							: undefined,
					}))
				: [],
		[data, productNames, query],
	);

	const openMovement = (
		product: InventoryProduct,
		type: InventoryMovementType,
	) => {
		setMovementModal({ product, type });
		setIsMovementOpen(true);
	};

	const confirmDelete = async () => {
		if (!deleteModal) return;
		await deleteProduct(deleteModal.product.id);
		setDeleteModal(null);
	};

	return {
		data,
		error,
		isLoading,
		retry,
		saveProduct,
		registerMovement,
		tab,
		query,
		productRows,
		movementRows,
		productModal,
		isProductOpen,
		movementModal,
		isMovementOpen,
		deleteModal,
		hasProducts: (data?.products.length ?? 0) > 0,
		hasMovements: (data?.movements.length ?? 0) > 0,
		changeTab: setTab,
		search: setQuery,
		clearSearch: () => setQuery(""),
		openCreateProduct: () => {
			setProductModal({});
			setIsProductOpen(true);
		},
		openEditProduct: (product: InventoryProduct) => {
			setProductModal({ product });
			setIsProductOpen(true);
		},
		closeProductModal: () => setIsProductOpen(false),
		openMovement,
		closeMovementModal: () => setIsMovementOpen(false),
		openDelete: (product: InventoryProduct) => setDeleteModal({ product }),
		closeDelete: () => setDeleteModal(null),
		confirmDelete,
	};
}
