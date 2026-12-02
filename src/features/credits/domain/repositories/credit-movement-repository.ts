import type { CreditMovement } from "../models/credit-movement";

export interface CreditMovementRepository {
	getMovements(): CreditMovement[];
	saveMovement(movement: CreditMovement): void;
	deleteMovementsForCredit(creditId: string): void;
}
