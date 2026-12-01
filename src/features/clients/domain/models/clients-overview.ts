import type { Client } from "./client";
import type { ClientFigures } from "./client-figures";
import type { ClientsSummary } from "./clients-summary";

export interface ClientsOverview {
	clients: Client[];
	figures: Record<string, ClientFigures>;
	summary: ClientsSummary;
}
