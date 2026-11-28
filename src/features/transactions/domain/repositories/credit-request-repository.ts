import type { CreditRequest } from "../models/credit-request";

export interface CreditRequestRepository {
	saveCreditRequest(request: CreditRequest): void;
}
