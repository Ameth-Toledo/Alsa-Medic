export interface ConfirmDialogProps {
	title: string;
	message: string;
	confirmLabel?: string;
	/** Si la acción no está permitida, solo se informa el motivo. */
	blocked?: boolean;
	onCancel: () => void;
	onConfirm: () => void;
}
