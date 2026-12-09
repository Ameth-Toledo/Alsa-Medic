import type { Client } from "../../../../features/clients/domain/models/client";
import type { Credit } from "../../../../features/credits/domain/models/credit";
import type { CreditMovement } from "../../../../features/credits/domain/models/credit-movement";
import type { InventoryMovement } from "../../../../features/inventory/domain/models/inventory-movement";
import type { InventoryProduct } from "../../../../features/inventory/domain/models/inventory-product";
import type { Project } from "../../../../features/projects/domain/models/project";
import type { Quotation } from "../../../../features/quotations/domain/models/quotation";
import type { Sale } from "../../../../features/sales/domain/models/sale";
import type { SaleIncomeMovement } from "../../../../features/sales/domain/models/sale-income-movement";
import type { BusinessSettings } from "../../../../features/settings/domain/models/business-settings";
import type { Purchase } from "../../../../features/suppliers/domain/models/purchase";
import type { Supplier } from "../../../../features/suppliers/domain/models/supplier";
import type { SupplierPayment } from "../../../../features/suppliers/domain/models/supplier-payment";
import type { Transaction } from "../../../../features/transactions/domain/models/transaction";

/** Todo lo que se guarda en el sistema nuevo, ya con su forma y sus folios. */
export interface MigrationData {
	clients: Client[];
	suppliers: Supplier[];
	projects: Project[];
	products: InventoryProduct[];
	inventoryMovements: InventoryMovement[];
	sales: Sale[];
	saleIncomes: SaleIncomeMovement[];
	purchases: Purchase[];
	supplierPayments: SupplierPayment[];
	transactions: Transaction[];
	credits: Credit[];
	creditMovements: CreditMovement[];
	quotations: Quotation[];
	settings: Partial<BusinessSettings>;
}
