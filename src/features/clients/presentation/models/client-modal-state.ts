import type { Client } from "../../domain/models/client";

/** `null` cerrada; sin `client` es un alta. */
export type ClientModalState = { client?: Client } | null;
