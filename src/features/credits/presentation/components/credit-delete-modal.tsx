"use client";

import { useState } from "react";
import { getErrorMessage } from "../../../../core/http/api-error";
import { buttonStyles } from "../../../../shared/components/kit/styles";
import Drawer from "../../../../shared/components/ui/drawer";
import type { CreditDeleteModalProps } from "../models/credit-delete-modal-props";
import { useCreditDrawer } from "../viewmodels/use-credit-drawer";

export default function CreditDeleteModal({
	credit,
	onClose,
	onConfirm,
}: CreditDeleteModalProps) {
	const { isOpen, close, handleClose } = useCreditDrawer(onClose);
	const [error, setError] = useState("");

	return (
		<Drawer
			open={isOpen}
			id="credit-delete-panel"
			title="Eliminar crédito"
			subtitle={`¿Eliminar ${credit.folio} de ${credit.creditor}?`}
			onClose={handleClose}
			onSubmit={async (event) => {
				event.preventDefault();
				setError("");
				try {
					await onConfirm(credit);
					close();
				} catch (caught) {
					setError(getErrorMessage(caught, "No se pudo eliminar el crédito."));
				}
			}}
			initialFocus="#credit-delete-cancel"
			footer={
				<>
					<button
						type="button"
						id="credit-delete-cancel"
						onClick={handleClose}
						className={buttonStyles.secondary}
					>
						Cancelar
					</button>
					<button type="submit" className={buttonStyles.danger}>
						Eliminar crédito
					</button>
				</>
			}
		>
			<p className="text-xs text-muted-foreground">
				Se eliminará también el ingreso por el monto recibido y los egresos de
				los pagos asociados. Esta acción no se puede deshacer.
			</p>
			{error && (
				<p role="alert" className="mt-3 text-xs text-red-600 dark:text-red-400">
					{error}
				</p>
			)}
		</Drawer>
	);
}
