import type { CreateSaleInput } from "../../domain/models/create-sale-input";

export interface NewSaleModalProps {
	open: boolean;
	initialProjectId?: string;
	onClose: () => void;
	/** Debe lanzar si no se pudo crear; el formulario muestra el mensaje y se queda abierto. */
	onCreate: (input: CreateSaleInput) => Promise<unknown>;
}
