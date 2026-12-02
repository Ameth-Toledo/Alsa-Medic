import {
	supplierLedgerRepository,
	supplierRepository,
} from "../../suppliers/di/supplier-repository";
import { SupplierTaxPurchaseRepository } from "../data/repositories/supplier-tax-purchase-repository";
import type { TaxPurchaseRepository } from "../domain/repositories/tax-purchase-repository";

export const taxPurchaseRepository: TaxPurchaseRepository =
	new SupplierTaxPurchaseRepository(supplierRepository, supplierLedgerRepository);
