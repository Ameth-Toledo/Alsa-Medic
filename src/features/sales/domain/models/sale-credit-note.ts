import type { CreditNoteReason } from "./credit-note-reason";

export interface SaleCreditNote {
	id: string;
	date: string;
	amount: number;
	reason: CreditNoteReason;
	note?: string;
}
