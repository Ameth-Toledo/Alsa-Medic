import type { Sale } from "./sale";
import type { SaleCreditNote } from "./sale-credit-note";

export interface RegisterCreditNoteResult {
	sale: Sale;
	creditNote: SaleCreditNote;
}
