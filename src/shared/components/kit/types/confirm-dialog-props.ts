export interface ConfirmDialogProps {
	title: string;
	message: string;
	confirmLabel?: string;
	/** `primary` para acciones que no destruyen nada. */
	tone?: "danger" | "primary";
	/** Si la acción no está permitida, solo se informa el motivo. */
	blocked?: boolean;
	onCancel: () => void;
	/** Puede ser asíncrona; si lanza, el diálogo se queda abierto y muestra el motivo. */
	onConfirm: () => void | Promise<void>;
}
