import { roundMoney } from "../../../core/lib/round-money";
import type { SaleConceptForm } from "./models/sale-concept-form";

/** Total de los renglones; lo que aún no es número cuenta como 0. */
export function getSaleFormTotal(lines: SaleConceptForm[]) {
	return roundMoney(
		lines.reduce(
			(sum, line) =>
				sum + (Number(line.quantity) || 0) * (Number(line.unitPrice) || 0),
			0,
		),
	);
}
