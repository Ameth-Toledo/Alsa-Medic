import { httpClient } from "../../../core/http/di/http-client";
import { inventoryRepository as inventoryModuleRepository } from "../../inventory/di/inventory-repository";
import { SupplierInventoryAdapter } from "../data/repositories/http-supplier-inventory-repository";
import { HttpSupplierLedgerRepository } from "../data/repositories/http-supplier-ledger-repository";
import { HttpSupplierRepository } from "../data/repositories/http-supplier-repository";
import type { InventoryRepository } from "../domain/repositories/inventory-repository";
import type { SupplierLedgerRepository } from "../domain/repositories/supplier-ledger-repository";
import type { SupplierRepository } from "../domain/repositories/supplier-repository";

export const supplierRepository: SupplierRepository = new HttpSupplierRepository(httpClient);
export const supplierLedgerRepository: SupplierLedgerRepository = new HttpSupplierLedgerRepository(httpClient);
export const inventoryRepository: InventoryRepository = new SupplierInventoryAdapter(inventoryModuleRepository);
