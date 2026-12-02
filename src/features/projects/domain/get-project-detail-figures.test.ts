import { describe, expect, it } from "vitest";
import { getProjectDetailFigures } from "./get-project-detail-figures";
import type { ProjectMovement } from "./models/project-movement";
import type { ProjectSale } from "./models/project-sale";

const sale: ProjectSale = {
	folio: "VTA-1",
	date: "2026-11-01",
	client: "Cliente",
	projectName: "Proyecto",
	total: 2400,
	paid: 2000,
	balance: 400,
};

const movement = (patch: Partial<ProjectMovement>): ProjectMovement => ({
	id: "mov",
	number: 1,
	date: "2026-11-02",
	type: "Ingreso",
	amount: 0,
	concept: "",
	category: "Otros",
	automatic: false,
	...patch,
});

describe("cifras del detalle de proyecto", () => {
	it("la utilidad es cobrado menos egresos y avanza la meta", () => {
		const figures = getProjectDetailFigures({ incomeGoal: 10000 }, [sale], [
			movement({ type: "Egreso", amount: 1850 }),
		]);

		expect(figures).toEqual({
			billed: 2400,
			due: 400,
			collected: 2000,
			expenses: 1850,
			profit: 150,
			goalProgress: 20,
		});
	});

	it("suma ingresos manuales y no repite los automáticos", () => {
		const figures = getProjectDetailFigures({ incomeGoal: 0 }, [sale], [
			movement({ amount: 500 }),
			movement({ amount: 2400, automatic: true }),
		]);

		expect(figures.collected).toBe(2500);
		expect(figures.goalProgress).toBeNull();
	});
});
