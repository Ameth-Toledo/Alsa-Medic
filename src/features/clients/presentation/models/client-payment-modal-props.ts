import type { ClientAccountSale } from "../../domain/models/client-account-sale";
import type { ClientPaymentProject } from "../../domain/models/client-payment-project";
import type { ClientPaymentInput } from "../../domain/models/client-payment-input";

export interface ClientPaymentModalProps {
	open: boolean;
	clientName: string;
	/** Ventas con saldo, la más antigua primero. */
	sales: ClientAccountSale[];
	projects: ClientPaymentProject[];
	onClose: () => void;
	/** Debe lanzar si no se pudo registrar; el formulario muestra el mensaje y se queda abierto. */
	onApply: (input: ClientPaymentInput) => Promise<void>;
}
