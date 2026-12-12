import { roundMoney } from "../sale-status-rules";
import type { Sale } from "../models/sale";
import type { UpdateSalePaymentInput } from "../models/update-sale-payment-input";
import type { SaleRepository } from "../repositories/sale-repository";

export class UpdateSalePaymentUseCase {
	constructor(private readonly repository: SaleRepository) {}

	/** Valida lo evidente; que el nuevo monto no deje la venta sin cubrir lo decide la API con el saldo real. */
	async execute(input: UpdateSalePaymentInput): Promise<Sale> {
		const amount = roundMoney(input.amount);

		if (!Number.isFinite(amount) || amount <= 0) {
			throw new Error("El monto del abono debe ser mayor a 0.");
		}
		if (!input.date) throw new Error("Selecciona la fecha del abono.");

		return this.repository.updatePayment({
			...input,
			amount,
			reference: input.reference?.trim() || undefined,
			note: input.note?.trim() || undefined,
		});
	}
}
