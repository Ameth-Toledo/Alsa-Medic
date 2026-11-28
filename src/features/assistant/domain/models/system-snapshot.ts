import type { Project } from "../../../projects/domain/models/project";
import type { Sale } from "../../../sales/domain/models/sale";
import type { Purchase } from "../../../suppliers/domain/models/purchase";
import type { Supplier } from "../../../suppliers/domain/models/supplier";
import type { SupplierPayment } from "../../../suppliers/domain/models/supplier-payment";
import type { Transaction } from "../../../transactions/domain/models/transaction";

export interface SystemSnapshot {
	sales: Sale[];
	projects: Project[];
	suppliers: Supplier[];
	purchases: Purchase[];
	payments: SupplierPayment[];
	transactions: Transaction[];
	inventoryCost: number;
}
