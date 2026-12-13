import type { Client } from "../models/client";
import type { ClientAccountSale } from "../models/client-account-sale";
import type { ClientPaymentProject } from "../models/client-payment-project";
import type { ClientPaymentInput } from "../models/client-payment-input";

/** Puerto hacia las ventas y abonos de un cliente; Clientes no conoce el módulo que los guarda. */
export interface ClientAccountPort {
	getSalesByClient(client: Pick<Client, "id" | "name">): Promise<ClientAccountSale[]>;
	registerPayment(input: ClientPaymentInput): Promise<void>;
	/** Proyectos a los que se puede asignar el ingreso de un abono. */
	getProjects(): Promise<ClientPaymentProject[]>;
}
