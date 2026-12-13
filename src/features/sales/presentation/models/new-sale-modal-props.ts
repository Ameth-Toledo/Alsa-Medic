import type { Sale } from "../../domain/models/sale";
import type { CreateSaleInput } from "../../domain/models/create-sale-input";

export interface NewSaleModalProps {
	open: boolean;
	initialProjectId?: string;
	/** Venta a editar; sin ella el formulario crea una nueva. */
	sale?: Sale;
	onClose: () => void;
	/** Guarda (crea o, con `sale`, edita). Debe lanzar si no se pudo; el formulario muestra el mensaje y se queda abierto. */
	onCreate: (input: CreateSaleInput) => Promise<unknown>;
}
