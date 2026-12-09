import type { CleaningContext } from "../models/cleaning-context";
import type { LegacyProduct } from "../models/legacy-product";
import type { LegacyProject } from "../models/legacy-project";
import type { LegacySupplier } from "../models/legacy-supplier";
import type { LegacySupplierMove } from "../models/legacy-supplier-move";
import { isPositive } from "./is-positive";
import { isValidDate } from "./is-valid-date";
import { tidyText } from "./tidy-text";

const amount = (value: number | undefined) => (value !== undefined && Number.isFinite(value) && value > 0 ? value : 0);

export function cleanLegacyPurchases(
	moves: LegacySupplierMove[],
	suppliers: LegacySupplier[],
	projects: LegacyProject[],
	products: LegacyProduct[],
	context: CleaningContext,
): LegacySupplierMove[] {
	const supplierIds = new Set(suppliers.map((item) => item.id));
	const projectIds = new Set(projects.map((item) => item.id));
	const productIds = new Set(products.map((item) => item.id));

	return moves.flatMap((move) => {
		if (!supplierIds.has(move.supplierId)) {
			context.warn(`Una compra del ${move.date} apunta a un proveedor que no existe; se omitió.`);
			return [];
		}
		if (!isValidDate(move.date)) {
			context.warn(`Una compra tiene la fecha «${move.date}» inválida; se omitió.`);
			return [];
		}

		const projectId = move.projectId?.trim();
		const concept = tidyText(move.concept, context, { max: 500 });
		return [{
			...move,
			type: move.type?.trim().toLowerCase() || "compra",
			concept: concept ?? tidyText(move.note, context, { max: 500 }) ?? "Compra",
			note: tidyText(move.note, context, { max: 500 }),
			projectId: projectId && projectIds.has(projectId) ? projectId : undefined,
			subtotal: amount(move.subtotal),
			shipping: amount(move.shipping),
			iva: amount(move.iva),
			retIva: amount(move.retIva),
			retIsr: amount(move.retIsr),
			ivaRate: amount(move.ivaRate),
			retIvaRate: amount(move.retIvaRate),
			retIsrRate: amount(move.retIsrRate),
			credit: Boolean(move.credit),
			items: (move.items ?? []).flatMap((item) => {
				if (!isPositive(item.qty, 2) || !(item.cost >= 0)) {
					context.warn(`Compra del ${move.date}: se quitó un renglón con cantidad o costo inválidos.`);
					context.fixed("Renglones con cantidad o precio inválidos quitados");
					return [];
				}
				const productId = item.productId?.trim();
				return [{
					...item,
					desc: tidyText(item.desc, context, { max: 500 }) ?? "Sin descripción",
					productId: productId && productIds.has(productId) ? productId : undefined,
				}];
			}),
		}];
	});
}
