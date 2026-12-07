import { describe, expect, it } from "vitest";
import { createRecordingHttpClient, failure, ok } from "../../../../core/http/recording-http-client";
import { HttpInventoryRepository } from "./http-inventory-repository";

const api = {
	id: "uuid-1",
	number: 2,
	name: "Jeringas",
	sku: null,
	unit: "pza",
	stock: 6,
	minimum_stock: 8,
	cost: 10,
	price: 20,
	project_id: "p1",
	created_at: "2026-12-01T10:00:00Z",
};

describe("HttpInventoryRepository", () => {
	it("adapta producto y movimiento de la API", async () => {
		const products = createRecordingHttpClient(() => ok([api]));
		expect((await new HttpInventoryRepository(products.http).getProducts())[0]).toEqual({
			id: "uuid-1",
			number: 2,
			name: "Jeringas",
			sku: undefined,
			unit: "pza",
			stock: 6,
			minimumStock: 8,
			cost: 10,
			price: 20,
			projectId: "p1",
			createdAt: "2026-12-01",
		});

		const movements = createRecordingHttpClient(() =>
			ok([{ id: "m1", number: 3, product_id: "uuid-1", date: "2026-12-05", type: "Salida", quantity: 4, note: null, sale_folio: "VTA-0001" }]),
		);
		expect((await new HttpInventoryRepository(movements.http).getMovements())[0]).toEqual({
			id: "m1",
			number: 3,
			productId: "uuid-1",
			date: "2026-12-05",
			type: "Salida",
			quantity: 4,
			note: undefined,
			saleFolio: "VTA-0001",
		});
	});

	it("manda stock mínimo y fecha del movimiento al guardar un producto", async () => {
		const { http, calls } = createRecordingHttpClient(() => ok(api));

		await new HttpInventoryRepository(http).createProduct(
			{ name: "Jeringas", unit: "pza", stock: 6, minimumStock: 8, cost: 10, price: 20 },
			"2026-12-06",
		);

		expect(calls[0]).toEqual({
			method: "POST",
			path: "/api/v1/inventory/products",
			body: {
				name: "Jeringas",
				sku: null,
				unit: "pza",
				stock: 6,
				minimum_stock: 8,
				cost: 10,
				price: 20,
				project_id: null,
				movement_date: "2026-12-06",
			},
		});
	});

	it("registra un movimiento y devuelve el producto actualizado", async () => {
		const { http, calls } = createRecordingHttpClient(() => ok({ movement: { id: "m" }, product: { ...api, stock: 2 } }, 201));

		const product = await new HttpInventoryRepository(http).registerMovement("uuid-1", {
			type: "Salida",
			quantity: 4,
			date: "2026-12-05",
		});

		expect(product.stock).toBe(2);
		expect(calls[0]).toEqual({
			method: "POST",
			path: "/api/v1/inventory/products/uuid-1/movements",
			body: { type: "Salida", quantity: 4, date: "2026-12-05", note: null },
		});
	});

	it("propaga el motivo cuando la API rechaza la salida o el borrado", async () => {
		const { http } = createRecordingHttpClient(() => failure(409, "existencia insuficiente"));
		const repository = new HttpInventoryRepository(http);

		await expect(repository.registerMovement("x", { type: "Salida", quantity: 99, date: "2026-12-05" })).rejects.toThrow("existencia insuficiente");
		await expect(repository.deleteProduct("x")).rejects.toThrow("existencia insuficiente");
	});
});
