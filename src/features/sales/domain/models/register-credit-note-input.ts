import type { CreditNoteReason } from "./credit-note-reason";

export interface RegisterCreditNoteInput {
	folio: string;
	amount: number;
	date: string;
	reason: CreditNoteReason;
	note?: string;
}
