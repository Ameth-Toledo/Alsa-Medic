import { roundMoney } from "../../../../core/lib/round-money";
import { getCreditFigures } from "../get-credit-figures";
import { getCreditInstallmentRows } from "../get-credit-installment-rows";
import type { CreditDetail } from "../models/credit-detail";
import type { CreditRepository } from "../repositories/credit-repository";

export class GetCreditDetailUseCase {
	constructor(private readonly repository: CreditRepository) {}

	/** `undefined` si el crédito no existe. */
	async execute(id: string, today: string): Promise<CreditDetail | undefined> {
		const credit = await this.repository.getCredit(id);
		if (!credit) return undefined;

		const figures = getCreditFigures(credit);
		const installments = getCreditInstallmentRows(credit, today);

		return {
			credit,
			figures,
			installments,
			nextInstallment: installments.find((row) => row.state !== "Pagada"),
			toPay: Math.max(0, roundMoney(credit.totalToPay - figures.paid)),
		};
	}
}
