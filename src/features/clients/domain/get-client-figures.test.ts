import { describe, expect, it } from "vitest";
import { getClientFigures } from "./get-client-figures";

describe("cifras de un cliente", () => {
	it("agrupa sus ventas sin distinguir acentos ni mayúsculas", () => {
		const figures = getClientFigures({ id: "cli-1", name: "Clínica San Rafael" }, [
			{ clientName: "Clinica San Rafael", total: 2400, balance: 0 },
			{ clientName: "clínica san rafael", total: 100, balance: 50 },
			{ clientName: "Hospital General", total: 900, balance: 900 },
		]);

		expect(figures).toEqual({ saleCount: 2, billed: 2500, balance: 50 });
	});

	it("usa el id cuando la venta lo trae, aunque el nombre haya cambiado", () => {
		const figures = getClientFigures({ id: "cli-1", name: "Clínica Nueva" }, [
			{ clientId: "cli-1", clientName: "Nombre anterior", total: 300, balance: 100 },
			{ clientId: "cli-2", clientName: "Clínica Nueva", total: 900, balance: 900 },
		]);

		expect(figures).toEqual({ saleCount: 1, billed: 300, balance: 100 });
	});
});
