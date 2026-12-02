import { describe, expect, it } from "vitest";
import type { InventoryProductForm } from "./models/inventory-product-form";
import type { InventoryProduct } from "./models/inventory-product";
import { validateInventoryProduct } from "./validate-inventory-product";

const product: InventoryProduct = {
	id: "prd-1",
	number: 1,
	name: "Producto",
	sku: "SKU-1",
	unit: "pza",
	stock: 1,
	minimumStock: 0,
	cost: 0,
	price: 1,
	createdAt: "2026-01-01",
};

const form: InventoryProductForm = {
	name: "Producto nuevo",
	sku: "sku-1",
	unit: "pza",
	stock: "0",
	minimumStock: "0",
	cost: "0",
	price: "1",
	projectId: "",
};

describe("validación de producto", () => {
	it("detecta un SKU repetido sin distinguir mayúsculas", () => {
		expect(validateInventoryProduct(form, [product]).sku).toBe(
			"Ya existe un producto con ese SKU.",
		);
	});

	it("permite conservar el SKU al editar el mismo producto", () => {
		expect(validateInventoryProduct(form, [product], product.id).sku).toBeUndefined();
	});

	it("rechaza existencias negativas o con decimales", () => {
		expect(
			validateInventoryProduct({ ...form, sku: "NUEVO", stock: "-1" }, [product])
				.stock,
		).toBeDefined();
		expect(
			validateInventoryProduct({ ...form, sku: "NUEVO", stock: "1.5" }, [product])
				.stock,
		).toBeDefined();
	});
});
