import type { Client } from "../../domain/models/client";
import type { ClientRow } from "./client-row";

export interface ClientsTableProps {
	rows: ClientRow[];
	onEdit: (client: Client) => void;
}
