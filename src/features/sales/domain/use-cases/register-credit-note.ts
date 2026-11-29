import type { RegisterCreditNoteInput } from "../models/register-credit-note-input";
import type { RegisterCreditNoteResult } from "../models/register-credit-note-result";
import type { SaleCreditNote } from "../models/sale-credit-note";
import type { SaleRepository } from "../repositories/sale-repository";
import { getSaleBalance, roundMoney } from "../sale-status-rules";

export class RegisterCreditNoteUseCase {
	constructor(private readonly saleRepository: SaleRepository) {}

	execute(input: RegisterCreditNoteInput): RegisterCreditNoteResult {
		const sale = this.saleRepository.getSaleByFolio(input.folio);
		if (!sale) throw new Error("No se encontró la venta.");

		const amount = roundMoney(input.amount);
		if (!Number.isFinite(amount) || amount <= 0) {
			throw new Error("El monto de la nota de crédito debe ser mayor a 0.");
		}

		const balance = getSaleBalance(sale);
		if (amount > balance) {
			throw new Error("El monto no puede ser mayor al saldo pendiente.");
		}

		const note: SaleCreditNote = {
			id: `${sale.folio}-NC-${(sale.creditNotes?.length ?? 0) + 1}`,
			date: input.date,
			amount,
			reason: input.reason,
			note: input.note?.trim() || undefined,
		};
		const updated = {
			...sale,
			creditNotes: [...(sale.creditNotes ?? []), note],
		};

		this.saleRepository.saveSale(updated);
		return { sale: updated, creditNote: note };
	}
}
