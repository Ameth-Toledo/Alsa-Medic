import { roundMoney } from "../../../../core/lib/round-money";
import type { ClientPaymentInput } from "../models/client-payment-input";
import type { ClientAccountPort } from "../repositories/client-account-port";

export class RegisterClientPaymentUseCase {
	constructor(private readonly account: ClientAccountPort) {}

	/** Valida lo evidente; que el abono no exceda el saldo de la venta lo decide la API. */
	async execute(input: ClientPaymentInput): Promise<void> {
		const amount = roundMoney(input.amount);
		if (!input.saleFolio) throw new Error("Elige la venta a la que se aplica el abono.");
		if (!Number.isFinite(amount) || amount <= 0) throw new Error("El monto del abono debe ser mayor a 0.");
		if (!input.date) throw new Error("Selecciona la fecha del abono.");

		await this.account.registerPayment({ ...input, amount, reference: input.reference?.trim() || undefined });
	}
}
