"use client";

import ConfirmDialog from "../../../../shared/components/kit/confirm-dialog";
import type { CreditDeleteModalProps } from "../models/credit-delete-modal-props";

export default function CreditDeleteModal({
	credit,
	onClose,
	onConfirm,
}: CreditDeleteModalProps) {
	return (
		<ConfirmDialog
			title="Eliminar crédito"
			message={`¿Eliminar ${credit.folio} de ${credit.creditor}? Se eliminará también el ingreso por el monto recibido y los egresos de los pagos asociados. Esta acción no se puede deshacer.`}
			confirmLabel="Eliminar crédito"
			onCancel={onClose}
			onConfirm={async () => {
				await onConfirm(credit);
				onClose();
			}}
		/>
	);
}
