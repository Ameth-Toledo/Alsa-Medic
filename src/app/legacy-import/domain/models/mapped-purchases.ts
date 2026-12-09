import type { Purchase } from "../../../../features/suppliers/domain/models/purchase";
import type { SupplierPayment } from "../../../../features/suppliers/domain/models/supplier-payment";
import type { Transaction } from "../../../../features/transactions/domain/models/transaction";

export interface MappedPurchases {
	purchases: Purchase[];
	payments: SupplierPayment[];
	transactions: Transaction[];
}
