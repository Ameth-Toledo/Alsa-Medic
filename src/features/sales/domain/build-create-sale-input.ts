import type { CreateSaleInput } from "./models/create-sale-input";
import type { SaleClient } from "./models/sale-client";
import type { SaleForm } from "./models/sale-form";
import type { SaleProject } from "./models/sale-project";

/** Convierte un formulario ya validado en la venta que se crea. */
export function buildCreateSaleInput(
	form: SaleForm,
	clients: SaleClient[],
	projects: SaleProject[],
): CreateSaleInput {
	return {
		client: clients.find((item) => item.id === form.client)?.name ?? form.client,
		project: form.project
			? projects.find((item) => item.id === form.project)?.name
			: undefined,
		date: form.date,
		notes: form.notes.trim() || undefined,
		concepts: form.lines.map((line) => ({
			description: line.description.trim(),
			type: line.type,
			quantity: Number(line.quantity),
			unitPrice: Number(line.unitPrice),
		})),
	};
}
