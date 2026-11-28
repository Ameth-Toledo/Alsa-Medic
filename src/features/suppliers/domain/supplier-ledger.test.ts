import { describe, expect, it } from "vitest";
import type { Transaction } from "../../transactions/domain/models/transaction";
import {
	seedPurchases,
	seedSupplierPayments,
} from "../data/constants/seed-supplier-ledger";
import { seedSuppliers } from "../data/constants/seed-suppliers";
import type { Purchase } from "./models/purchase";
import type { PurchaseForm } from "./models/purchase-form";
import type { SupplierPayment } from "./models/supplier-payment";
import { getPurchaseFormTotals, validatePayment } from "./supplier-rules";
import { canDeletePurchase } from "./use-cases/delete-supplier-records";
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

function setup() {
	const purchases: Purchase[] = [];
	const payments: SupplierPayment[] = [];
	const transactions: Transaction[] = [];
	const entries: unknown[] = [];
	const ledger = {
		getPurchases: () => purchases,
		getPayments: () => payments,
		savePurchase: (item: Purchase) => purchases.push(item),
		savePayment: (item: SupplierPayment) => payments.push(item),
		deletePurchase: () => {},
		deletePayment: () => {},
	};
	const purchase = new RegisterPurchaseUseCase(
		ledger,
		{ getProducts: () => [], saveEntry: (item) => entries.push(item) },
		new RegisterPaymentUseCase(ledger, {
			getTransactions: () => transactions,
			saveTransaction: (item) => transactions.push(item),
			deleteTransaction: () => {},
		}),
	);

	return { purchase, purchases, payments, transactions, entries };
}

describe("compras y pagos", () => {
	it("calcula subtotal, envío, IVA y total", () => {
		expect(getPurchaseFormTotals(form)).toEqual({ subtotal: 1000, shipping: 50, tax: 160, total: 1210 });
	});

	it("una compra a crédito no genera egreso y sí entrada de inventario", () => {
		const state = setup();
		state.purchase.execute(seedSuppliers[0], form);
		expect(state.transactions).toHaveLength(0);
		expect(state.entries).toHaveLength(1);
	});

	it("una compra pagada genera un solo egreso", () => {
		const state = setup();
		state.purchase.execute(seedSuppliers[0], { ...form, payNow: true });
		expect(state.transactions).toMatchObject([{ type: "Egreso", amount: 1210, automatic: true }]);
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
});
