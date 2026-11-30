import type { Purchase } from "../../domain/models/purchase";
import type { Supplier } from "../../domain/models/supplier";
import type { SupplierPayment } from "../../domain/models/supplier-payment";

export interface SuppliersTableProps {
	suppliers: Supplier[];
	purchases: Purchase[];
	payments: SupplierPayment[];
	onEdit: (supplier: Supplier) => void;
}
