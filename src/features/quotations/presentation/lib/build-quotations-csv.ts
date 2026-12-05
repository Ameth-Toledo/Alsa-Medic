import type { QuotationRow } from "../models/quotation-row";

const headers = ["Folio", "Fecha", "Cliente", "Conceptos", "Total", "Estado"];

function escapeCsv(value: string) {
	const clean = value.replace(/\r?\n/g, " ");
	return /[",\r\n]/.test(clean) ? `"${clean.replaceAll('"', '""')}"` : clean;
}

/** CSV en UTF-8 con BOM para que Excel respete los acentos. */
export function buildQuotationsCsv(rows: QuotationRow[]) {
	const lines = rows.map(({ quotation, conceptCount, total }) =>
		[
			escapeCsv(quotation.folio),
			escapeCsv(quotation.date),
			escapeCsv(quotation.clientName),
			String(conceptCount),
			total.toFixed(2),
			escapeCsv(quotation.status),
		].join(","),
	);
	return `\uFEFF${[headers.join(","), ...lines].join("\r\n")}\r\n`;
}
