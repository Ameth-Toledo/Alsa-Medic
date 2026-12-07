import { unwrap, unwrapEmpty } from "../../../../core/http/api-error";
import type { HttpClient } from "../../../../core/http/http-client";
import type { InventoryMovement } from "../../domain/models/inventory-movement";
import type { InventoryMovementInput } from "../../domain/models/inventory-movement-input";
import type { InventoryProduct } from "../../domain/models/inventory-product";
import type { InventoryProductInput } from "../../domain/models/inventory-product-input";
import type { InventoryRepository } from "../../domain/repositories/inventory-repository";
import type {
	InventoryMovementApi,
	InventoryProductApi,
	RegisterMovementApiResponse,
} from "../models/inventory-api";

const PRODUCTS = "/api/v1/inventory/products";
const productUrl = (id: string) => `${PRODUCTS}/${encodeURIComponent(id)}`;

function toProduct(api: InventoryProductApi): InventoryProduct {
	return {
		id: api.id,
		number: api.number,
		name: api.name,
		sku: api.sku ?? undefined,
		unit: api.unit,
		stock: api.stock,
		minimumStock: api.minimum_stock,
		cost: api.cost,
		price: api.price,
		projectId: api.project_id ?? undefined,
		createdAt: api.created_at.slice(0, 10),
	};
}

function toMovement(api: InventoryMovementApi): InventoryMovement {
	return {
		id: api.id,
		number: api.number,
		productId: api.product_id,
		date: api.date,
		type: api.type,
		quantity: api.quantity,
		note: api.note ?? undefined,
		saleFolio: api.sale_folio ?? undefined,
	};
}

function toBody(input: InventoryProductInput, movementDate: string) {
	return {
		name: input.name,
		sku: input.sku ?? null,
		unit: input.unit,
		stock: input.stock,
		minimum_stock: input.minimumStock,
		cost: input.cost,
		price: input.price,
		project_id: input.projectId ?? null,
		movement_date: movementDate,
	};
}

export class HttpInventoryRepository implements InventoryRepository {
	constructor(private readonly http: HttpClient) {}

	async getProducts(): Promise<InventoryProduct[]> {
		const response = await this.http.get<InventoryProductApi[]>(PRODUCTS);
		return unwrap(response, "No se pudo cargar el inventario.").map(toProduct);
	}

	async getMovements(): Promise<InventoryMovement[]> {
		const response = await this.http.get<InventoryMovementApi[]>("/api/v1/inventory/movements");
		return unwrap(response, "No se pudieron cargar los movimientos.").map(toMovement);
	}

	async createProduct(input: InventoryProductInput, movementDate: string): Promise<InventoryProduct> {
		const response = await this.http.post<InventoryProductApi>(PRODUCTS, toBody(input, movementDate));
		return toProduct(unwrap(response, "No se pudo guardar el producto."));
	}

	async updateProduct(id: string, input: InventoryProductInput, movementDate: string): Promise<InventoryProduct> {
		const response = await this.http.put<InventoryProductApi>(productUrl(id), toBody(input, movementDate));
		return toProduct(unwrap(response, "No se pudo guardar el producto."));
	}

	async deleteProduct(id: string): Promise<void> {
		unwrapEmpty(await this.http.delete(productUrl(id)), "No se pudo eliminar el producto.");
	}

	async registerMovement(productId: string, input: InventoryMovementInput): Promise<InventoryProduct> {
		const response = await this.http.post<RegisterMovementApiResponse>(`${productUrl(productId)}/movements`, {
			type: input.type,
			quantity: input.quantity,
			date: input.date,
			note: input.note ?? null,
		});

		return toProduct(unwrap(response, "No se pudo registrar el movimiento.").product);
	}
}
