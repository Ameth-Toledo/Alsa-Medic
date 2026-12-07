import { describe, expect, it } from "vitest";
import type { Purchase } from "../models/purchase";
import type { PurchaseForm } from "../models/purchase-form";
import type { Supplier } from "../models/supplier";
import type { SupplierForm } from "../models/supplier-form";
import type { SupplierPayment } from "../models/supplier-payment";
import { DeletePaymentUseCase } from "./delete-payment";
import { DeletePurchaseUseCase } from "./delete-purchase";
import { DeleteSupplierUseCase } from "./delete-supplier";
import { createFakeSupplierRepositories } from "./fake-supplier-repositories";
import { GetSupplierDetailUseCase } from "./get-supplier-detail";
import { GetSuppliersOverviewUseCase } from "./get-suppliers-overview";
import { RegisterPaymentUseCase } from "./register-payment";
import { RegisterPurchaseUseCase } from "./register-purchase";
import { SaveSupplierUseCase } from "./save-supplier";

const uno: Supplier = { id: "p-1", number: 1, name: "Proveedor Uno" };
const dos: Supplier = { id: "p-2", number: 2, name: "Proveedor Dos" };
const purchases: Purchase[] = [
	{ id: "c-1", supplierId: "p-1", date: "2026-11-01", concept: "A", subtotal: 1000, shipping: 0, tax: 0 },
	{ id: "c-2", supplierId: "p-2", date: "2026-11-02", concept: "B", subtotal: 500, shipping: 0, tax: 0 },
];
const payments: SupplierPayment[] = [
	{ id: "pg-1", supplierId: "p-1", date: "2026-11-03", amount: 400, method: "Efectivo" },
];

describe("proveedores", () => {
	it("el resumen junta saldos de cada proveedor con su libro", async () => {
		const { supplierRepository, ledgerRepository } = createFakeSupplierRepositories([uno, dos], purchases, payments);

		const overview = await new GetSuppliersOverviewUseCase(supplierRepository, ledgerRepository).execute();

		expect(overview.balances["p-1"]).toEqual({ invested: 1000, paid: 400, balance: 600 });
		expect(overview.summary).toEqual({ count: 2, invested: 1500, payable: 1100 });
	});

	it("el detalle trae solo lo suyo con su saldo y los productos; undefined si no existe", async () => {
		const { supplierRepository, ledgerRepository } = createFakeSupplierRepositories([uno, dos], purchases, payments);
		const useCase = new GetSupplierDetailUseCase(supplierRepository, ledgerRepository, {
			getProducts: async () => [{ id: "art-1", name: "Guantes", unitCost: 10 }],
		});

		const detail = await useCase.execute("p-1");

		expect(detail?.movements.map((item) => item.record.id)).toEqual(["pg-1", "c-1"]);
		expect(detail?.balance).toEqual({ invested: 1000, paid: 400, balance: 600 });
		expect(detail?.products).toHaveLength(1);
		expect(await useCase.execute("p-9")).toBeUndefined();
	});

	it("guarda limpiando el formulario: crea sin id y edita por id", async () => {
		const { supplierRepository, created, calls } = createFakeSupplierRepositories([uno]);
		const form: SupplierForm = {
			name: " Nuevo ",
			contact: "",
			phone: "",
			email: "",
			rfc: " abc010101xyz ",
			address: "",
			notes: "",
		};
		const useCase = new SaveSupplierUseCase(supplierRepository);

		await useCase.execute(form);
		await useCase.execute(form, uno);

		expect(created).toEqual([{ name: "Nuevo", contact: undefined, phone: undefined, email: undefined, rfc: "ABC010101XYZ", address: undefined, notes: undefined }]);
		expect(calls).toEqual(["update:p-1"]);
	});

	it("la compra va a la API con sus renglones; egresos e inventario los genera ella", async () => {
		const { ledgerRepository, createdPurchases } = createFakeSupplierRepositories([uno]);
		const form: PurchaseForm = {
			date: "2026-11-28",
			items: [
				{ key: 1, productId: "art-1", concept: " Guantes ", quantity: "10", unitCost: "100" },
				{ key: 2, productId: "", concept: "Flete", quantity: "1", unitCost: "" },
			],
			shipping: "50",
			includesTax: true,
			payNow: true,
			method: "Efectivo",
			reference: " ",
		};

		await new RegisterPurchaseUseCase(ledgerRepository).execute(uno, form);

		expect(createdPurchases).toEqual([
			{
				supplierId: "p-1",
				date: "2026-11-28",
				items: [
					{ productId: "art-1", concept: "Guantes", quantity: 10, unitCost: 100 },
					{ productId: undefined, concept: "Flete", quantity: 1, unitCost: 0 },
				],
				shipping: 50,
				includesTax: true,
				payNow: true,
				method: "Efectivo",
				reference: undefined,
			},
		]);
	});

	it("el pago se redondea y viaja con el proveedor", async () => {
		const { ledgerRepository, registeredPayments } = createFakeSupplierRepositories([uno]);

		await new RegisterPaymentUseCase(ledgerRepository).execute(uno, {
			date: "2026-11-30",
			amount: "100.005",
			method: "Transferencia",
			reference: " SPEI-1 ",
		});

		expect(registeredPayments).toEqual([
			{ supplierId: "p-1", input: { amount: 100.01, date: "2026-11-30", method: "Transferencia", reference: "SPEI-1" } },
		]);
	});

	it("las eliminaciones se delegan a la API", async () => {
		const { supplierRepository, ledgerRepository, calls } = createFakeSupplierRepositories([uno], purchases, payments);

		await new DeletePurchaseUseCase(ledgerRepository).execute(purchases[0]);
		await new DeletePaymentUseCase(ledgerRepository).execute(payments[0]);
		await new DeleteSupplierUseCase(supplierRepository).execute("p-1");

		expect(calls).toEqual(["delete-purchase:c-1", "delete-payment:pg-1", "delete-supplier:p-1"]);
	});
});
