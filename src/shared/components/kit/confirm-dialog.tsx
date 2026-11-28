"use client";

import { useRef, useState } from "react";
import Modal from "./modal";
import { buttonStyles } from "./styles";

interface ConfirmDialogProps {
	title: string;
	message: string;
	confirmLabel?: string;
	/** Si la acción no está permitida, solo se informa el motivo. */
	blocked?: boolean;
	onCancel: () => void;
	onConfirm: () => void;
}

export default function ConfirmDialog({
	title,
	message,
	confirmLabel = "Eliminar",
	blocked = false,
	onCancel,
	onConfirm,
}: ConfirmDialogProps) {
	const [error, setError] = useState("");
	const doneRef = useRef(false);

	const handleConfirm = () => {
		if (blocked || doneRef.current) return;
		doneRef.current = true;
		try {
			onConfirm();
		} catch {
			doneRef.current = false;
			setError("No se pudo completar la acción. Inténtalo de nuevo.");
		}
	};

	return (
		<Modal
			size="sm"
			title={title}
			onClose={onCancel}
			onSubmit={handleConfirm}
			footer={
				<>
					<button
						type="button"
						data-autofocus
						onClick={onCancel}
						className={buttonStyles.secondary}
					>
						{blocked ? "Entendido" : "Cancelar"}
					</button>
					{!blocked && (
						<button type="submit" className={buttonStyles.danger}>
							{confirmLabel}
						</button>
					)}
				</>
			}
		>
			<p className="text-xs leading-5 text-muted-foreground sm:col-span-2">
				{message}
			</p>
			{error && (
				<p role="alert" className="text-xs text-red-600 sm:col-span-2 dark:text-red-400">
					{error}
				</p>
			)}
		</Modal>
	);
}
