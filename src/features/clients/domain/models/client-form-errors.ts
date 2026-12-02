import type { ClientForm } from "./client-form";

export type ClientFormErrors = Partial<Record<keyof ClientForm, string>>;
