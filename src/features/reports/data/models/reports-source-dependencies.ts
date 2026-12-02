import type { ReportCreditMovementInput } from "./report-credit-movement-input";
import type { ReportInventoryMovementInput } from "./report-inventory-movement-input";
import type { ReportInventoryProductInput } from "./report-inventory-product-input";
import type { ReportProjectInput } from "./report-project-input";
import type { ReportSaleInput } from "./report-sale-input";
import type { ReportSupplierPaymentInput } from "./report-supplier-payment-input";

export interface ReportsSourceDependencies {
	getSales(): ReportSaleInput[];
	getSupplierPayments(): ReportSupplierPaymentInput[];
	getCreditMovements(): ReportCreditMovementInput[];
	getProjects(): ReportProjectInput[];
	getInventoryProducts(): ReportInventoryProductInput[];
	getInventoryMovements(): ReportInventoryMovementInput[];
	getReceivables(): number;
	getPayables(): number;
	getBusinessName(): string;
}
