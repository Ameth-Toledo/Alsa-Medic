import type { Client } from "../../domain/models/client";
import type { ClientForm } from "../../domain/models/client-form";

/** Lo que necesita el formulario, sin importar quién lo pinte. */
export interface ClientFormOptions {
	open: boolean;
	/** Cliente que se edita; sin él es un alta. */
	client?: Client;
	onClose: () => void;
	/** Debe lanzar si no se pudo guardar; el formulario muestra el mensaje y se queda abierto. */
	onSave: (form: ClientForm, current?: Client) => Promise<void>;
}
