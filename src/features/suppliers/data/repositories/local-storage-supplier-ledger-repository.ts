import { createLocalStorageCollection } from "../../../../core/lib/local-storage-collection";
import type { Purchase } from "../../domain/models/purchase";
import type { SupplierPayment } from "../../domain/models/supplier-payment";
import type { SupplierLedgerRepository } from "../../domain/repositories/supplier-ledger-repository";
import {
	seedPurchases,
	seedSupplierPayments,
} from "../constants/seed-supplier-ledger";

const purchases = createLocalStorageCollection<Purchase>(
	"alsa-medic-purchases",
	seedPurchases,
);
const payments = createLocalStorageCollection<SupplierPayment>(
	"alsa-medic-supplier-payments",
	seedSupplierPayments,
);

export const localStorageSupplierLedgerRepository: SupplierLedgerRepository = {
	getPurchases: () => purchases.read(),
	getPayments: () => payments.read(),
	savePurchase: (purchase) => {
		purchases.write([...purchases.read(), purchase]);
	},
	savePayment: (payment) => {
		payments.write([...payments.read(), payment]);
	},
	deletePurchase: (id) => {
		purchases.write(purchases.read().filter((item) => item.id !== id));
	},
	deletePayment: (id) => {
		payments.write(payments.read().filter((item) => item.id !== id));
	},
};
