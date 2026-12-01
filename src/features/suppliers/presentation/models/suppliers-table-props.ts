import type { Supplier } from "../../domain/models/supplier";
import type { SupplierRow } from "./supplier-row";

export interface SuppliersTableProps {
	rows: SupplierRow[];
	onEdit: (supplier: Supplier) => void;
}
