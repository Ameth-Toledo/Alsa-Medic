import { describe, expect, it } from "vitest";
import { getInventorySummary } from "./get-inventory-summary";
import type { InventoryProduct } from "./models/inventory-product";

const products: InventoryProduct[] = [
	{
		id: "prd-1",
		number: 1,
		name: "Producto uno",
		unit: "pza",
		stock: 5,
		minimumStock: 2,
		cost: 4,
		price: 10,
		createdAt: "2026-01-01",
	},
	{
		id: "prd-2",
		number: 2,
		name: "Producto dos",
		unit: "pza",
		stock: 1,
		minimumStock: 3,
		cost: 5,
		price: 20,
		createdAt: "2026-01-02",
	},
];

describe("resumen de inventario", () => {
	it("calcula venta potencial, ganancia, inversión y stock bajo", () => {
		expect(getInventorySummary(products)).toEqual({
			count: 2,
			potentialSale: 70,
			expectedProfit: 45,
			investment: 25,
			lowStock: 1,
		});
	});

	it("marca stock bajo cuando la existencia iguala el mínimo", () => {
		const [product] = products;

		expect(
			getInventorySummary([{ ...product, stock: 2, minimumStock: 2 }]).lowStock,
		).toBe(1);
	});
});
