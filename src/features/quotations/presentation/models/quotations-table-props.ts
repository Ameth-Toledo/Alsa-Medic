import type { Quotation } from "../../domain/models/quotation";
import type { QuotationRow } from "./quotation-row";

export interface QuotationsTableProps {
	rows: QuotationRow[];
	onPrint: (quotation: Quotation) => void;
	onEdit: (quotation: Quotation) => void;
}
