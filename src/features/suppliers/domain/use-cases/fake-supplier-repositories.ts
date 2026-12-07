import type { Purchase } from "../models/purchase";
import type { PaymentInput } from "../models/payment-input";
import type { PurchaseInput } from "../models/purchase-input";
import type { Supplier } from "../models/supplier";
import type { SupplierPayment } from "../models/supplier-payment";
import type { SupplierLedgerRepository } from "../repositories/supplier-ledger-repository";
import type { SupplierRepository } from "../repositories/supplier-repository";

/** Repositorios falsos para pruebas: guardan en memoria y anotan lo que reciben. */
export function createFakeSupplierRepositories(
	suppliers: Supplier[] = [],
	purchases: Purchase[] = [],
	payments: SupplierPayment[] = [],
) {
	const calls: string[] = [];
	const createdPurchases: PurchaseInput[] = [];
	const registeredPayments: { supplierId: string; input: PaymentInput }[] = [];
	const created: unknown[] = [];

	const supplierRepository: SupplierRepository = {
		getSuppliers: async () => suppliers,
		getSupplier: async (id) => suppliers.find((item) => item.id === id),
		createSupplier: async (input) => {
			created.push(input);
			return { id: "nuevo", number: 9, ...input };
		},
		updateSupplier: async (id, input) => {
			calls.push(`update:${id}`);
			return { id, number: 1, ...input };
		},
		deleteSupplier: async (id) => {
			calls.push(`delete-supplier:${id}`);
		},
	};
	const ledgerRepository: SupplierLedgerRepository = {
		getLedger: async (supplierId) => ({
			purchases: purchases.filter((item) => item.supplierId === supplierId),
			payments: payments.filter((item) => item.supplierId === supplierId),
		}),
		createPurchase: async (input) => {
			createdPurchases.push(input);
		},
		deletePurchase: async (id) => {
			calls.push(`delete-purchase:${id}`);
		},
		registerPayment: async (supplierId, input) => {
			registeredPayments.push({ supplierId, input });
		},
		deletePayment: async (id) => {
			calls.push(`delete-payment:${id}`);
		},
	};

	return { supplierRepository, ledgerRepository, calls, created, createdPurchases, registeredPayments };
}
