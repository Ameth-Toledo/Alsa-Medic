import { unwrap } from "../../../../core/http/api-error";
import type { HttpClient } from "../../../../core/http/http-client";
import type { SaleProject } from "../../domain/models/sale-project";
import type { SaleFormOptions } from "../../domain/models/sale-form-options";
import type { SaleFormOptionsRepository } from "../../domain/repositories/sale-form-options-repository";
import type { NamedApi, ProductApi } from "../models/sale-api";

/** Clientes, proyectos y productos que se pueden elegir al registrar una venta. */
export class HttpSaleFormOptionsRepository implements SaleFormOptionsRepository {
	constructor(private readonly http: HttpClient) {}

	async getProjects(): Promise<SaleProject[]> {
		const response = await this.http.get<NamedApi[]>("/api/v1/projects");

		return unwrap(response, "No se pudieron cargar los proyectos.").map(({ id, name }) => ({ id, name }));
	}

	async getFormOptions(): Promise<SaleFormOptions> {
		const [clients, projects, products] = await Promise.all([
			this.http.get<NamedApi[]>("/api/v1/clients"),
			this.http.get<NamedApi[]>("/api/v1/projects"),
			this.http.get<ProductApi[]>("/api/v1/inventory/products"),
		]);

		return {
			clients: unwrap(clients, "No se pudieron cargar los clientes.").map(({ id, name }) => ({ id, name })),
			projects: unwrap(projects, "No se pudieron cargar los proyectos.").map(({ id, name }) => ({ id, name })),
			catalogItems: unwrap(products, "No se pudo cargar el inventario.").map((product) => ({
				id: product.id,
				description: product.name,
				type: "Producto" as const,
				price: product.price,
			})),
		};
	}
}
