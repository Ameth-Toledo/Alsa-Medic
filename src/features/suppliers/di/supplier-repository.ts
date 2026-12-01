import { localStorageSupplierLedgerRepository } from "../data/repositories/local-storage-supplier-ledger-repository";
import { localStorageSupplierRepository } from "../data/repositories/local-storage-supplier-repository";
import type { SupplierLedgerRepository } from "../domain/repositories/supplier-ledger-repository";
import type { SupplierRepository } from "../domain/repositories/supplier-repository";

export const supplierRepository: SupplierRepository = localStorageSupplierRepository;
export const supplierLedgerRepository: SupplierLedgerRepository =
	localStorageSupplierLedgerRepository;
