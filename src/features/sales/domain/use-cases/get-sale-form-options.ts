import type { SaleProject } from "../models/sale-project";
import type { SaleFormOptions } from "../models/sale-form-options";
import type { SaleFormOptionsRepository } from "../repositories/sale-form-options-repository";

export class GetSaleFormOptionsUseCase {
	constructor(private readonly repository: SaleFormOptionsRepository) {}

	getProjects(): Promise<SaleProject[]> {
		return this.repository.getProjects();
	}

	execute(): Promise<SaleFormOptions> {
		return this.repository.getFormOptions();
	}
}
