import Modal from "../../../../shared/components/kit/modal";
import { buttonStyles } from "../../../../shared/components/kit/styles";
import type { Sale } from "../../domain/models/sale";

interface ConfirmDeleteSaleModalProps {
	open: boolean;
	sale: Sale | undefined;
	onClose: () => void;
	onConfirm: () => void;
	/** Por qué falló el borrado, si falló. */
	error?: string;
}

export default function ConfirmDeleteSaleModal({
	open,
	sale,
	onClose,
	onConfirm,
	error,
}: ConfirmDeleteSaleModalProps) {
	if (!open || !sale) return null;

	return (
		<Modal
			size="sm"
			title="Eliminar venta"
			subtitle={`${sale.folio} · ${sale.client}`}
			onClose={onClose}
			onSubmit={onConfirm}
			footer={
				<>
					<button type="button" data-autofocus onClick={onClose} className={buttonStyles.secondary}>
						Cancelar
					</button>
					<button type="submit" className={buttonStyles.danger}>
						Eliminar
					</button>
				</>
			}
		>
			<p className="text-xs leading-5 text-muted-foreground sm:col-span-2">
				La venta se eliminará junto con sus abonos y el ingreso generado en Ingresos y
				Egresos. Esta acción no se puede deshacer.
			</p>
			{error && (
				<p role="alert" className="text-xs text-red-600 sm:col-span-2 dark:text-red-400">
					{error}
				</p>
			)}
		</Modal>
	);
}
