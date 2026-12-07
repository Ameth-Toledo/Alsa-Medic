import { roundMoney } from "../../../../core/lib/round-money";
import { parseAmount } from "../../../../core/lib/text";
import type { PaymentForm } from "../models/payment-form";
import type { Supplier } from "../models/supplier";
import type { SupplierLedgerRepository } from "../repositories/supplier-ledger-repository";

export class RegisterPaymentUseCase {
	constructor(private readonly ledger: SupplierLedgerRepository) {}

	/** La API baja el saldo, genera el egreso y rechaza un pago mayor al saldo. */
	execute(supplier: Supplier, form: PaymentForm): Promise<void> {
		return this.ledger.registerPayment(supplier.id, {
			amount: roundMoney(parseAmount(form.amount)),
			date: form.date,
			method: form.method,
			reference: form.reference.trim() || undefined,
		});
	}
}
