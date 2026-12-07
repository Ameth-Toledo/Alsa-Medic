import type { CreditRequest } from "../models/credit-request";

export interface CreditRequestRepository {
	/** Da de alta el crédito; la API registra su ingreso en el libro. */
	createCredit(request: CreditRequest): Promise<void>;
}
