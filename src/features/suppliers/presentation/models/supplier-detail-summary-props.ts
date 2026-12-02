import type { SupplierBalance } from "../../domain/models/supplier-balance";

export interface SupplierDetailSummaryProps {
	balance: SupplierBalance;
	movementCount: number;
}
