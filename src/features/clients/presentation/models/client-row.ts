import type { Client } from "../../domain/models/client";
import type { ClientFigures } from "../../domain/models/client-figures";

/** Fila ya calculada que la tabla solo tiene que pintar. */
export interface ClientRow extends ClientFigures {
	client: Client;
	initials: string;
	detailHref: string;
}
