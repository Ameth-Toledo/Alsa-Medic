import ConfirmDialog from "../../../../shared/components/kit/confirm-dialog";
import type { SupplierMovementConfirmProps } from "../models/supplier-movement-confirm-props";

export default function SupplierMovementConfirm({
	movement,
	onCancel,
	onConfirm,
}: SupplierMovementConfirmProps) {
	const isPurchase = movement.kind === "purchase";
	const blocked = !movement.canDelete;

	return (
		<ConfirmDialog
			title={
				blocked
					? "No se puede eliminar la compra"
					: `Eliminar ${isPurchase ? "compra" : "pago"}`
			}
			message={
				blocked
					? "Los pagos registrados superarían lo comprado. Elimina primero el pago correspondiente."
					: isPurchase
						? "Bajarán lo invertido y el saldo, y se descontará de Inventario lo que esta compra había sumado."
						: "El saldo por pagar subirá y también se eliminará su egreso en Ingresos y Egresos."
			}
			blocked={blocked}
			onCancel={onCancel}
			onConfirm={onConfirm}
		/>
	);
}
