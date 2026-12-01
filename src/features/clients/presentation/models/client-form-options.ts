import type { Client } from "../../domain/models/client";
import type { ClientForm } from "../../domain/models/client-form";

/** Lo que necesita el formulario, sin importar quién lo pinte. */
export interface ClientFormOptions {
	open: boolean;
	/** Cliente que se edita; sin él es un alta. */
	client?: Client;
	onClose: () => void;
	onSave: (form: ClientForm, current?: Client) => void;
}
