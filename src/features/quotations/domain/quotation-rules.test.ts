import { describe, expect, it } from "vitest";
import { filterQuotations } from "./filter-quotations";
import { getNextQuotationFolio } from "./get-next-quotation-folio";
import { getQuotationTotals } from "./get-quotation-totals";
import { getQuotationValidUntil } from "./get-quotation-valid-until";
import { getQuotationsSummary } from "./get-quotations-summary";
import type { Quotation } from "./models/quotation";
import { sortQuotations } from "./sort-quotations";

const base: Quotation = {
	id: "a",
	folio: "COT-01",
	date: "2026-10-09",
	clientName: "Clínica San Rafael",
	validityDays: 15,
	ivaRate: 16,
	status: "Borrador",
	lines: [
		{ description: "Guantes", quantity: 2, unitPrice: 100 },
		{ description: "Gasas", quantity: 1, unitPrice: 50.5 },
	],
};

const quotations: Quotation[] = [
	base,
	{ ...base, id: "b", folio: "COT-02", status: "Aceptada", clientName: "Hospital General" },
	{ ...base, id: "c", folio: "COT-03", status: "Convertida en venta", date: "2026-10-20" },
	{ ...base, id: "d", folio: "COT-04", status: "Rechazada", ivaRate: 0 },
];

describe("reglas de cotizaciones", () => {
	it("calcula subtotal, IVA y total", () => {
		expect(getQuotationTotals(base.lines, 16)).toEqual({
			subtotal: 250.5,
			iva: 40.08,
			total: 290.58,
		});
		expect(getQuotationTotals(base.lines, 0).iva).toBe(0);
	});

	it("resume cantidad, monto y aceptadas (con convertidas)", () => {
		expect(getQuotationsSummary(quotations)).toEqual({
			count: 4,
			totalAmount: 290.58 * 3 + 250.5,
			accepted: 2,
		});
	});

	it("filtra por pestaña y por folio o cliente", () => {
		const ids = (filter: Parameters<typeof filterQuotations>[2], query = "") =>
			filterQuotations(quotations, query, filter).map((item) => item.id);

		expect(ids("Aceptadas")).toEqual(["b", "c"]);
		expect(ids("Rechazadas")).toEqual(["d"]);
		expect(ids("Todas", "hospital")).toEqual(["b"]);
		expect(ids("Aceptadas", "cot-03")).toEqual(["c"]);
	});

	it("ordena de la más reciente a la más antigua", () => {
		expect(sortQuotations(quotations).map((item) => item.id)).toEqual(["c", "d", "b", "a"]);
	});

	it("genera el folio consecutivo", () => {
		expect(getNextQuotationFolio([])).toBe("COT-01");
		expect(getNextQuotationFolio(quotations)).toBe("COT-05");
		expect(getNextQuotationFolio([{ folio: "COT-999" }])).toBe("COT-1000");
	});

	it("vigente hasta = fecha + días de vigencia", () => {
		expect(getQuotationValidUntil("2026-10-09", 15)).toBe("2026-10-24");
		expect(getQuotationValidUntil("2026-12-25", 10)).toBe("2027-01-04");
	});
});
