import type { CreditRepository } from "../repositories/credit-repository";

export class DeleteCreditUseCase {
	constructor(private readonly repository: CreditRepository) {}

	execute(creditId: string): Promise<void> {
		return this.repository.deleteCredit(creditId);
	}
}
