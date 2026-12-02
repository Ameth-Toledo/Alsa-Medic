import type { CreditMovementCategory } from "./credit-movement-category";
import type { CreditMovementType } from "./credit-movement-type";

export interface CreditMovement {
	id: string;
	number: number;
	folio: string;
	creditId: string;
	creditFolio: string;
	type: CreditMovementType;
	category: CreditMovementCategory;
	date: string;
	amount: number;
	concept: string;
	paymentId?: string;
}
