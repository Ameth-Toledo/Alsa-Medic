import { toIsoDate } from "../../../../core/lib/format-date";
import type { QuotationRow } from "../models/quotation-row";
import { buildQuotationsCsv } from "./build-quotations-csv";

export function downloadQuotationsCsv(rows: QuotationRow[]) {
	const blob = new Blob([buildQuotationsCsv(rows)], { type: "text/csv;charset=utf-8" });
	const url = URL.createObjectURL(blob);
	const link = document.createElement("a");

	link.href = url;
	link.download = `cotizaciones-${toIsoDate(new Date())}.csv`;
	link.click();
	link.remove();
	URL.revokeObjectURL(url);
}
