import type { Credit } from "../models/credit";

export interface CreditRepository {
	getCredits(): Credit[];
	saveCredit(credit: Credit): void;
	deleteCredit(creditId: string): void;
}
