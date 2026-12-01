import type { ReactNode } from "react";

export interface BankViewProps {
	/** La app decide qué formulario se abre; `onSaved` vuelve a leer Bancos. */
	renderTransactionModal: (
		type: "Ingreso" | "Egreso",
		onClose: () => void,
		onSaved: () => void,
	) => ReactNode;
}
