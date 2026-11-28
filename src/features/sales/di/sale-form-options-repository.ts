import { projectRepository } from "../../projects/di/project-repository";
import { staticSaleFormOptionsRepository } from "../data/repositories/static-sale-form-options-repository";
import type { SaleFormOptionsRepository } from "../domain/repositories/sale-form-options-repository";

/** Los proyectos del formulario son los registrados en Proyectos. */
export const saleFormOptionsRepository: SaleFormOptionsRepository = {
	getFormOptions: () => ({
		...staticSaleFormOptionsRepository.getFormOptions(),
		projects: projectRepository
			.getProjects()
			.map(({ id, name }) => ({ id, name })),
	}),
};
