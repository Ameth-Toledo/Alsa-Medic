import type { Credit } from "../../domain/models/credit";

export interface CreditModalState {
	isCreateOpen: boolean;
	paymentCredit: Credit | null;
	deleteCredit: Credit | null;
}
