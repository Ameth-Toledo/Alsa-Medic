import { roundMoney } from "../sale-status-rules";
import type { RegisterSalePaymentInput } from "../models/register-sale-payment-input";
import type { RegisterSalePaymentResult } from "../models/register-sale-payment-result";
import type { SaleRepository } from "../repositories/sale-repository";

export class RegisterSalePaymentUseCase {
	constructor(private readonly repository: SaleRepository) {}

	/** Valida lo evidente aquí; que el abono no exceda el saldo lo decide la API, que ve el saldo real. */
	async execute(input: RegisterSalePaymentInput): Promise<RegisterSalePaymentResult> {
		const amount = roundMoney(input.amount);

		if (!Number.isFinite(amount) || amount <= 0) {
			throw new Error("El monto del abono debe ser mayor a 0.");
		}
		if (!input.date) throw new Error("Selecciona la fecha del abono.");

		const sale = await this.repository.registerPayment({
			...input,
			amount,
			reference: input.reference?.trim() || undefined,
			note: input.note?.trim() || undefined,
		});

		return { sale };
	}
}
