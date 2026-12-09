import type { CleaningContext } from "../models/cleaning-context";
import type { LegacyClient } from "../models/legacy-client";
import type { LegacyProduct } from "../models/legacy-product";
import type { LegacyProject } from "../models/legacy-project";
import { isValidDate } from "./is-valid-date";
import { tidyText } from "./tidy-text";

const nonNegative = (value: number | undefined, label: string, context: CleaningContext) => {
	if (value === undefined || (Number.isFinite(value) && value >= 0)) return value ?? 0;
	context.warn(`${label}: un importe negativo se dejó en 0.`);
	context.fixed("Importes negativos de catálogo puestos en 0");
	return 0;
};

export function cleanLegacyProjects(
	projects: LegacyProject[],
	clients: LegacyClient[],
	context: CleaningContext,
): LegacyProject[] {
	const clientIds = new Set(clients.map((client) => client.id));
	return projects.map((project) => {
		const name = tidyText(project.name, context, { max: 200 }) ?? "Sin nombre";
		let clientId = tidyText(project.clientId, context);
		if (clientId && !clientIds.has(clientId)) {
			context.warn(`Proyecto ${name}: su cliente no existe; quedó sin cliente.`);
			context.fixed("Referencias a clientes que no existen quitadas");
			clientId = undefined;
		}
		const date = (value: string | undefined) => {
			const text = tidyText(value, context);
			if (text && !isValidDate(text)) {
				context.warn(`Proyecto ${name}: la fecha «${text}» no es válida y se omitió.`);
				return undefined;
			}
			return text;
		};

		return {
			...project,
			name,
			type: tidyText(project.type, context, { max: 30 })?.toLowerCase(),
			status: tidyText(project.status, context, { max: 30 })?.toLowerCase(),
			clientId,
			goal: nonNegative(project.goal, `Proyecto ${name}`, context),
			startDate: date(project.startDate),
			endDate: date(project.endDate),
			desc: tidyText(project.desc, context, { multiline: true }),
		};
	});
}

export function cleanLegacyProducts(
	products: LegacyProduct[],
	projects: LegacyProject[],
	context: CleaningContext,
): LegacyProduct[] {
	const projectIds = new Set(projects.map((project) => project.id));
	const skus = new Set<string>();

	return products.map((product) => {
		const name = tidyText(product.name, context, { max: 500 }) ?? "Sin nombre";
		let sku = tidyText(product.sku, context, { max: 60 });
		if (sku && skus.has(sku.toLowerCase())) {
			context.warn(`Producto ${name}: el SKU «${sku}» ya lo tiene otro producto; se quitó.`);
			context.fixed("SKU repetidos quitados (la base exige que sean únicos)");
			sku = undefined;
		}
		if (sku) skus.add(sku.toLowerCase());

		let projectId = tidyText(product.projectId, context);
		if (projectId && !projectIds.has(projectId)) {
			context.warn(`Producto ${name}: su proyecto no existe; quedó sin proyecto.`);
			context.fixed("Referencias a proyectos que no existen quitadas");
			projectId = undefined;
		}

		return {
			...product,
			name,
			sku,
			unit: tidyText(product.unit, context, { max: 20 }) ?? "pza",
			min: nonNegative(product.min, name, context),
			cost: nonNegative(product.cost, name, context),
			price: nonNegative(product.price, name, context),
			projectId,
			origin: tidyText(product.origin, context, { max: 30 }),
		};
	});
}
