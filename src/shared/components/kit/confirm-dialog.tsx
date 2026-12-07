"use client";

import { useRef, useState } from "react";
import { getErrorMessage } from "../../../core/http/api-error";
import Modal from "./modal";
import { buttonStyles } from "./styles";
import type { ConfirmDialogProps } from "./types/confirm-dialog-props";

export default function ConfirmDialog({
	title,
	message,
	confirmLabel = "Eliminar",
	tone = "danger",
	blocked = false,
	onCancel,
	onConfirm,
}: ConfirmDialogProps) {
	const [error, setError] = useState("");
	const doneRef = useRef(false);

	const handleConfirm = async () => {
		if (blocked || doneRef.current) return;
		doneRef.current = true;
		setError("");
		try {
			await onConfirm();
		} catch (caught) {
			doneRef.current = false;
			setError(getErrorMessage(caught, "No se pudo completar la acción. Inténtalo de nuevo."));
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
						<button type="submit" className={buttonStyles[tone]}>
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
