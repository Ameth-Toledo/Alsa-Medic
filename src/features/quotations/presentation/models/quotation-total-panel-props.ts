import type { QuotationStatus } from "../../domain/models/quotation-status";

export interface QuotationTotalPanelProps {
	total: number;
	status: QuotationStatus;
	statusOptions: readonly QuotationStatus[];
	isConverted: boolean;
	saleFolio?: string;
	saleHref?: string;
	onPrint: () => void;
	onStatusChange: (status: QuotationStatus) => void;
}
