import { describe, expect, it } from "vitest";
import type { QuotationRow } from "../models/quotation-row";
import { buildQuotationsCsv } from "./build-quotations-csv";

const row: QuotationRow = {
	quotation: {
		id: "cot-1",
		folio: "COT-01",
		date: "2026-10-09",
		clientName: 'Clínica "San Rafael", S.A.',
		validityDays: 15,
		ivaRate: 16,
		status: "Enviada",
		lines: [],
	},
	conceptCount: 2,
	total: 1234.5,
	detailHref: "/cotizaciones/detalle?id=cot-1",
};

describe("CSV de cotizaciones", () => {
	it("empieza con BOM, usa CRLF y escapa comas y comillas", () => {
		const csv = buildQuotationsCsv([row]);

		expect(csv.startsWith("\uFEFFFolio,Fecha,Cliente,Conceptos,Total,Estado\r\n")).toBe(true);
		expect(csv).toContain('COT-01,2026-10-09,"Clínica ""San Rafael"", S.A.",2,1234.50,Enviada\r\n');
	});
});
