import type { Credit } from "../../domain/models/credit";

export interface CreditDeleteModalProps {
	credit: Credit;
	onClose: () => void;
	/** Debe lanzar si no se pudo eliminar; el panel muestra el motivo y se queda abierto. */
	onConfirm: (credit: Credit) => Promise<void>;
}
