import type { CreateSaleInput } from "../../domain/models/create-sale-input";
import type { SaleProject } from "../../domain/models/sale-project";

export interface NewSaleModalProps {
	open: boolean;
	initialProjectId?: string;
	/** Proyectos registrados; si no llegan, se usan las opciones de ejemplo. */
	projects?: SaleProject[];
	onClose: () => void;
	onCreate: (input: CreateSaleInput) => void;
}
