import { roundMoney } from "../sale-status-rules";
import type { RegisterCreditNoteInput } from "../models/register-credit-note-input";
import type { RegisterCreditNoteResult } from "../models/register-credit-note-result";
import type { SaleRepository } from "../repositories/sale-repository";

export class RegisterCreditNoteUseCase {
	constructor(private readonly repository: SaleRepository) {}

	/** Valida lo evidente aquí; que la nota no exceda el saldo lo decide la API. */
	async execute(input: RegisterCreditNoteInput): Promise<RegisterCreditNoteResult> {
		const amount = roundMoney(input.amount);

		if (!Number.isFinite(amount) || amount <= 0) {
			throw new Error("El monto de la nota de crédito debe ser mayor a 0.");
		}

		const sale = await this.repository.registerCreditNote({
			...input,
			amount,
			note: input.note?.trim() || undefined,
		});
		const creditNote = sale.creditNotes?.at(-1);
		if (!creditNote) throw new Error("La API no devolvió la nota de crédito.");

		return { sale, creditNote };
	}
}
