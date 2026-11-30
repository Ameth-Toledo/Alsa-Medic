import { describe, expect, it } from "vitest";
import { saleIncomeToTransaction } from "./sale-income-to-transaction";

describe("abonos de ventas", () => {
	it("entran al libro como cobro automático con folio propio", () => {
		expect(
			saleIncomeToTransaction({
				id: "ingreso-1",
				number: 1,
				saleFolio: "VTA-0001",
				date: "2026-11-28",
				amount: 500,
				concept: "Abono VTA-0001",
				project: "Proyecto",
			}),
		).toMatchObject({
			code: "ABO-0001",
			type: "Ingreso",
			category: "Cobro de venta",
			automatic: true,
			saleFolio: "VTA-0001",
			projectName: "Proyecto",
		});
	});
});
