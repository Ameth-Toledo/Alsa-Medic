import type { ClientRecord } from "./client-record";

/** Acceso a los clientes que entrega quien compone la app. */
export interface ClientsSource {
	getClients(): ClientRecord[];
}
