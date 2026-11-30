import type { ReactNode } from "react";

export interface ModalProps {
	title: string;
	subtitle?: string;
	size?: "sm" | "md";
	footer: ReactNode;
	children: ReactNode;
	onClose: () => void;
	onSubmit: () => void;
}
