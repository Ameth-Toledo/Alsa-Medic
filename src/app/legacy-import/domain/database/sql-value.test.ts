import { describe, expect, it } from "vitest";
import { sqlDate, sqlDecimal, sqlText, sqlTimestamp } from "./sql-value";

describe("valores SQL", () => {
	it("escapa comillas y barras invertidas, y quita el carácter nulo", () => {
		expect(sqlText("D'Angelo")).toBe("'D''Angelo'");
		expect(sqlText("Ventas\\")).toBe("'Ventas\\\\'");
		expect(sqlText("a\u0000b")).toBe("'ab'");
		expect(sqlText(undefined)).toBe("NULL");
	});

	it("escribe decimales con la escala de la columna y fechas válidas", () => {
		expect(sqlDecimal(1.5, 4)).toBe("1.5000");
		expect(sqlDecimal(Number.NaN, 2)).toBe("NULL");
		expect(sqlDate("2026-10-09")).toBe("'2026-10-09'");
		expect(sqlDate("09/10/2026")).toBe("NULL");
		expect(sqlTimestamp("2026-08-18T02:19:44.399Z")).toBe("'2026-08-18 02:19:44.399'");
		expect(sqlTimestamp("")).toBe("DEFAULT");
	});
});
