import type { SaleProject } from "../models/sale-project";
import type { SaleFormOptions } from "../models/sale-form-options";

export interface SaleFormOptionsRepository {
	getFormOptions(): Promise<SaleFormOptions>;
	getProjects(): Promise<SaleProject[]>;
}
