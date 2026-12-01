"use client";

import Modal from "../../../../shared/components/kit/modal";
import { buttonStyles } from "../../../../shared/components/kit/styles";
import type { InventoryDeleteModalProps } from "../models/inventory-delete-modal-props";

export default function InventoryDeleteModal({
	product,
	onClose,
	onConfirm,
}: InventoryDeleteModalProps) {
	return (
		<Modal
			size="sm"
			title="Eliminar producto"
			subtitle={`¿Eliminar ${product.name}? También se borrarán sus movimientos.`}
			onClose={onClose}
			onSubmit={onConfirm}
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
		</Modal>
	);
}
