import type { Credit } from "../models/credit";
import type { CreditInput } from "../models/credit-input";
import type { CreditPaymentInput } from "../models/credit-payment-input";

export interface CreditRepository {
	getCredits(): Promise<Credit[]>;
	/** `undefined` si el crédito no existe. */
	getCredit(id: string): Promise<Credit | undefined>;
	/** La API registra también el ingreso "Crédito recibido" en el libro de movimientos. */
	createCredit(input: CreditInput): Promise<Credit>;
	/** La API reparte capital e intereses y registra el egreso "Pago de crédito". */
	registerPayment(creditId: string, input: CreditPaymentInput): Promise<Credit>;
	/** La API elimina también el ingreso y los egresos que generó el crédito. */
	deleteCredit(creditId: string): Promise<void>;
}
