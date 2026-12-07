import { describe, expect, it } from "vitest";
import type { TaxesOverview } from "../models/taxes-overview";
import type { TaxPeriod } from "../models/tax-period";
import type { TaxesRepository } from "../repositories/taxes-repository";
import { GetTaxesOverviewUseCase } from "./get-taxes-overview";

const overview: TaxesOverview = {
	period: "year",
	purchases: [],
	totals: { subtotal: 0, shipping: 0, iva: 0, ivaWithheld: 0, isrWithheld: 0, totalWithheld: 0, total: 0 },
};

function setup() {
	const calls: { period: TaxPeriod; today: string }[] = [];
	const repository: TaxesRepository = {
		async getTaxes(period, today) {
			calls.push({ period, today });
			return overview;
		},
	};

	return { useCase: new GetTaxesOverviewUseCase(repository), calls };
}

describe("caso de uso de vista de impuestos", () => {
	it("pide el periodo con la fecha local del usuario, sin pasar por UTC", async () => {
		const { useCase, calls } = setup();

		await expect(useCase.execute("year", new Date(2026, 11, 31, 23, 30))).resolves.toBe(overview);

		expect(calls).toEqual([{ period: "year", today: "2026-12-31" }]);
	});

	it("usa histórico por defecto", async () => {
		const { useCase, calls } = setup();

		await useCase.execute(undefined, new Date(2026, 0, 5));

		expect(calls).toEqual([{ period: "historic", today: "2026-01-05" }]);
	});
});
