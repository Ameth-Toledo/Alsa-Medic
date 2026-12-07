import type { ClientSale } from "../models/client-sale";

/** Puerto hacia las ventas; Clientes no conoce el módulo que las guarda. */
export interface ClientSalesPort {
	getSales(): Promise<ClientSale[]>;
}
