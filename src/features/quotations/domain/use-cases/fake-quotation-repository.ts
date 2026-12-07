import type { Quotation } from "../models/quotation";
import type { QuotationStatus } from "../models/quotation-status";
import type { SaveQuotationInput } from "../models/save-quotation-input";
import type { QuotationRepository } from "../repositories/quotation-repository";

/** Repositorio falso para pruebas: guarda en memoria y asigna folio como lo hace la API. */
export function createFakeQuotationRepository(initial: Quotation[] = []) {
	let items = [...initial];
	const calls: string[] = [];

	const repository: QuotationRepository = {
		getQuotations: async () => items,
		getQuotation: async (id) => items.find((item) => item.id === id),
		createQuotation: async (input: SaveQuotationInput) => {
			calls.push("create");
			const created: Quotation = { ...input, id: `cot-${items.length + 1}`, folio: `COT-${String(items.length + 1).padStart(2, "0")}` };
			items = [...items, created];
			return created;
		},
		updateQuotation: async (id, input) => {
			calls.push("update");
			const current = items.find((item) => item.id === id)!;
			const updated: Quotation = { ...current, ...input };
			items = items.map((item) => (item.id === id ? updated : item));
			return updated;
		},
		changeStatus: async (id: string, status: QuotationStatus) => {
			calls.push("status");
			const updated = { ...items.find((item) => item.id === id)!, status };
			items = items.map((item) => (item.id === id ? updated : item));
			return updated;
		},
		deleteQuotation: async (id) => {
			calls.push("delete");
			items = items.filter((item) => item.id !== id);
		},
	};

	return { repository, items: () => items, calls };
}
