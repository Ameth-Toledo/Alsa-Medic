"use client";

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

	return (
		<Drawer
			open={isOpen}
			id="credit-delete-panel"
			title="Eliminar crédito"
			subtitle={`¿Eliminar ${credit.folio} de ${credit.creditor}?`}
			onClose={handleClose}
			onSubmit={(event) => {
				event.preventDefault();
				close(() => onConfirm(credit));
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
		</Drawer>
	);
}
