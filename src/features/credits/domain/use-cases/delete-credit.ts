import type { CreditRepository } from "../repositories/credit-repository";
import type { CreditMovementRepository } from "../repositories/credit-movement-repository";

export class DeleteCreditUseCase {
	constructor(
		private readonly repository: CreditRepository,
		private readonly movements: CreditMovementRepository,
	) {}

	execute(creditId: string) {
		this.repository.deleteCredit(creditId);
		this.movements.deleteMovementsForCredit(creditId);
	}
}
