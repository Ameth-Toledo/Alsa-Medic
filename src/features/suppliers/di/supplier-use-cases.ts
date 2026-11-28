import { GetSuppliersUseCase } from "../domain/use-cases/get-suppliers";
import { SaveSupplierUseCase } from "../domain/use-cases/save-supplier";
import { supplierRepository } from "./supplier-repository";

export const getSuppliersUseCase = new GetSuppliersUseCase(supplierRepository);
export const saveSupplierUseCase = new SaveSupplierUseCase(supplierRepository);
