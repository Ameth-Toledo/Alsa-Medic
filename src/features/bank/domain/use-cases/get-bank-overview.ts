import { toIsoDate } from "../../../../core/lib/format-date";
import type { BankOverview } from "../models/bank-overview";
import type { BankRepository } from "../repositories/bank-repository";

export class GetBankOverviewUseCase {
	constructor(private readonly repository: BankRepository) {}

	/** Los totales, el flujo y la tendencia los calcula la API; aquí solo se le dice qué día es hoy. */
	execute(today: Date): Promise<BankOverview> {
		return this.repository.getBank(toIsoDate(today));
	}
}
