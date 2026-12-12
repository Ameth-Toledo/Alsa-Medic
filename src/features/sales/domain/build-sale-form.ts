import type { Sale } from "./models/sale";
import type { SaleForm } from "./models/sale-form";

/** Formulario con los datos de una venta ya guardada, para editarla. `nextKey` da la llave de cada renglón. */
export function buildSaleForm(sale: Sale, nextKey: () => number): SaleForm {
	return {
		client: sale.clientId ?? "",
		project: sale.projectId ?? "",
		date: sale.date,
		notes: sale.notes ?? "",
		lines: sale.concepts.map((concept) => ({
			key: nextKey(),
			catalogId: concept.productId ?? "manual",
			description: concept.description,
			type: concept.type,
			quantity: String(concept.quantity),
			unitPrice: String(concept.unitPrice),
		})),
	};
}
