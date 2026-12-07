"use client";

import { useState } from "react";
import { getErrorMessage } from "../../../../core/http/api-error";
import Modal from "../../../../shared/components/kit/modal";
import { buttonStyles } from "../../../../shared/components/kit/styles";
import type { InventoryDeleteModalProps } from "../models/inventory-delete-modal-props";

export default function InventoryDeleteModal({
	product,
	onClose,
	onConfirm,
}: InventoryDeleteModalProps) {
	const [error, setError] = useState("");

	const handleSubmit = async () => {
		setError("");
		try {
			await onConfirm();
		} catch (caught) {
			setError(getErrorMessage(caught, "No se pudo eliminar el producto."));
		}
	};

	return (
		<Modal
			size="sm"
			title="Eliminar producto"
			subtitle={`¿Eliminar ${product.name}? También se borrarán sus movimientos.`}
			onClose={onClose}
			onSubmit={handleSubmit}
			footer={
				<>
					<button type="button" onClick={onClose} className={buttonStyles.secondary}>
						Cancelar
					</button>
					<button type="submit" className={buttonStyles.danger}>
						Eliminar producto
					</button>
				</>
			}
		>
			<p className="text-xs text-muted-foreground sm:col-span-2">
				Esta acción no se puede deshacer.
			</p>
			{error && (
				<p role="alert" className="text-xs text-red-600 sm:col-span-2 dark:text-red-400">
					{error}
				</p>
			)}
		</Modal>
	);
}
