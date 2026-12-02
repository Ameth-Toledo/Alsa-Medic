import type { ReportSaleInput } from "../models/report-sale-input";

export function getDominantSaleCategory(sale: ReportSaleInput) {
	if (!sale.concepts?.length) return "Otros ingresos";

	const totals = sale.concepts.reduce(
		(result, concept) => {
			const key = concept.type === "Producto" ? "Productos" : "Servicios";
			result[key] += concept.quantity * concept.unitPrice;
			return result;
		},
		{ Productos: 0, Servicios: 0 },
	);

	return totals.Productos >= totals.Servicios ? "Productos" : "Servicios";
}
