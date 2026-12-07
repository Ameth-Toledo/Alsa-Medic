import type { Sale } from "../../domain/models/sale";
import SalesModal from "./sales-modal";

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
	const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		onConfirm();
	};

	return (
		<SalesModal
			open={open && Boolean(sale)}
			id="delete-sale-modal"
			title="Eliminar venta"
			subtitle={sale ? `${sale.folio} · ${sale.client}` : undefined}
			onClose={onClose}
			onSubmit={handleSubmit}
			footer={
				<>
					<button
						type="button"
						onClick={onClose}
						className="rounded-lg border border-border px-4 py-2 text-xs font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
					>
						Cancelar
					</button>
					<button
						type="submit"
						className="rounded-lg bg-red-700 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-red-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
					>
						Eliminar
					</button>
				</>
			}
		>
			<p className="text-xs leading-6 text-muted-foreground">
				La venta se eliminará junto con sus abonos y el ingreso generado en Ingresos y
				Egresos. Esta acción no se puede deshacer.
			</p>
			{error && (
				<p role="alert" className="mt-3 text-xs text-red-600 dark:text-red-400">
					{error}
				</p>
			)}
		</SalesModal>
	);
}
