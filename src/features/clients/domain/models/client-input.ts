import type { Client } from "./client";

/** Datos de un cliente sin id ni número: los asigna el servidor al crear. */
export type ClientInput = Omit<Client, "id" | "number">;
