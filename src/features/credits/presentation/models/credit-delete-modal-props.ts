import type { Credit } from "../../domain/models/credit";

export interface CreditDeleteModalProps {
	credit: Credit;
	onClose: () => void;
	onConfirm: (credit: Credit) => void;
}
