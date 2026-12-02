import { describe, expect, it } from "vitest";
import {
	seedPurchases,
	seedSupplierPayments,
} from "../data/constants/seed-supplier-ledger";
import { seedSuppliers } from "../data/constants/seed-suppliers";
import type { InventoryEntry } from "./models/inventory-entry";
import type { Purchase } from "./models/purchase";
import type { PurchaseForm } from "./models/purchase-form";
import type { SupplierPayment } from "./models/supplier-payment";
import { getPurchaseFormTotals } from "./get-purchase-form-totals";
import { validatePayment } from "./validate-payment";
import { canDeletePurchase } from "./can-delete-purchase";
import { DeletePaymentUseCase } from "./use-cases/delete-payment";
import { DeleteSupplierUseCase } from "./use-cases/delete-supplier";
import { RegisterPaymentUseCase } from "./use-cases/register-payment";
import { RegisterPurchaseUseCase } from "./use-cases/register-purchase";

const form: PurchaseForm = {
	date: "2026-11-28",
	items: [{ key: 1, productId: "art-1", concept: "Guantes", quantity: "10", unitCost: "100" }],
	shipping: "50",
	includesTax: true,
	payNow: false,
	method: "Efectivo",
	reference: "",
};

function setup({ failPayment = false } = {}) {
	const purchases: Purchase[] = [];
	const payments: SupplierPayment[] = [];
	const expenses = new Map<string, number>();
	const entries: InventoryEntry[] = [];
	const deletedSuppliers: string[] = [];
	const remove = <T,>(items: T[], matches: (item: T) => boolean) => {
		for (let index = items.length - 1; index >= 0; index -= 1) {
			if (matches(items[index])) items.splice(index, 1);
		}
	};
	const ledger = {
		getPurchases: () => [...purchases],
		getPayments: () => [...payments],
		savePurchase: (item: Purchase) => {
			purchases.push(item);
		},
		savePayment: (item: SupplierPayment) => {
			if (failPayment) throw new Error("Sin espacio");
			payments.push(item);
		},
		deletePurchase: (id: string) => remove(purchases, (item) => item.id === id),
		deletePayment: (id: string) => remove(payments, (item) => item.id === id),
	};
	const gateway = {
		registerExpense: ({ amount }: { amount: number }) => {
			const id = `mov-${expenses.size + 1}`;
			expenses.set(id, amount);
			return id;
		},
		removeExpense: (id: string) => {
			expenses.delete(id);
		},
	};
	const purchase = new RegisterPurchaseUseCase(
		ledger,
		{
			getProducts: () => [],
			saveEntry: (item) => {
				entries.push(item);
			},
			deleteEntriesByPurchase: (id) => remove(entries, (item) => item.purchaseId === id),
		},
		new RegisterPaymentUseCase(ledger, gateway),
	);
	const deletePayment = new DeletePaymentUseCase(ledger, gateway);
	const deleteSupplier = new DeleteSupplierUseCase(
		{
			getSuppliers: () => [],
			saveSupplier: () => {},
			deleteSupplier: (id) => deletedSuppliers.push(id),
		},
		ledger,
	);

	return { purchase, deletePayment, deleteSupplier, purchases, payments, expenses, entries, deletedSuppliers };
}

describe("compras y pagos", () => {
	it("calcula subtotal, envío, IVA y total", () => {
		expect(getPurchaseFormTotals(form)).toEqual({ subtotal: 1000, shipping: 50, tax: 160, total: 1210 });
	});

	it("una compra a crédito no genera egreso y sí entrada de inventario", () => {
		const state = setup();
		state.purchase.execute(seedSuppliers[0], form);
		expect(state.expenses.size).toBe(0);
		expect(state.entries).toHaveLength(1);
	});

	it("una compra pagada genera un solo egreso", () => {
		const state = setup();
		state.purchase.execute(seedSuppliers[0], { ...form, payNow: true });
		expect([...state.expenses.values()]).toEqual([1210]);
		expect(state.payments).toHaveLength(1);
	});

	it("el pago no puede superar el saldo", () => {
		const errors = validatePayment(
			{ date: "2026-11-28", amount: "101", method: "Efectivo", reference: "" },
			100,
		);
		expect(errors.amount).toContain("$100.00");
	});

	it("bloquea borrar una compra ya pagada", () => {
		expect(canDeletePurchase(seedPurchases[1], seedPurchases, seedSupplierPayments)).toBe(false);
		expect(canDeletePurchase(seedPurchases[4], [...seedPurchases], [])).toBe(true);
	});

	it("si falla el pago no queda compra, entrada ni egreso", () => {
		const state = setup({ failPayment: true });

		expect(() =>
			state.purchase.execute(seedSuppliers[0], { ...form, payNow: true }),
		).toThrow();
		expect(state.purchases).toHaveLength(0);
		expect(state.entries).toHaveLength(0);
		expect(state.expenses.size).toBe(0);
	});

	it("al eliminar un pago también elimina su egreso", () => {
		const state = setup();
		state.purchase.execute(seedSuppliers[0], { ...form, payNow: true });

		state.deletePayment.execute(state.payments[0]);

		expect(state.payments).toHaveLength(0);
		expect(state.expenses.size).toBe(0);
	});

	it("al eliminar al proveedor conserva los egresos ya pagados", () => {
		const state = setup();
		state.purchase.execute(seedSuppliers[0], { ...form, payNow: true });

		state.deleteSupplier.execute(seedSuppliers[0].id);

		expect(state.purchases).toHaveLength(0);
		expect(state.payments).toHaveLength(0);
		expect(state.expenses.size).toBe(1);
		expect(state.deletedSuppliers).toEqual([seedSuppliers[0].id]);
	});
});
