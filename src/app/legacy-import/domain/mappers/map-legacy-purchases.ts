import { roundMoney } from "../../../../core/lib/round-money";
import { getPurchaseTotal } from "../../../../features/suppliers/domain/get-purchase-total";
import type { Purchase } from "../../../../features/suppliers/domain/models/purchase";
import { paymentMethods } from "../../../../features/suppliers/domain/models/payment-method";
import type { Supplier } from "../../../../features/suppliers/domain/models/supplier";
import { cleanText } from "../clean-text";
import { getFolioNumber } from "../get-folio-number";
import type { LegacySupplierMove } from "../models/legacy-supplier-move";
import type { LegacyTransaction } from "../models/legacy-transaction";
import type { MappedPurchases } from "../models/mapped-purchases";
import type { MigrationWarnings } from "../models/migration-warnings";
import type { MovementNumbers } from "../models/movement-numbers";
import { normalizeMethod } from "../normalize-method";

const optionalAmount = (value: number | undefined) => (value && value > 0 ? roundMoney(value) : undefined);

/**
 * Una compra pagada genera, como en el sistema nuevo, su pago al proveedor y el
 * egreso en el libro; una compra a crédito queda con saldo por pagar.
 */
export function mapLegacyPurchases(
	moves: LegacySupplierMove[],
	suppliers: Supplier[],
	txns: LegacyTransaction[],
	numbers: MovementNumbers,
	consumed: Set<string>,
	warnings: MigrationWarnings,
): MappedPurchases {
	const result: MappedPurchases = { purchases: [], payments: [], transactions: [] };

	moves.forEach((move) => {
		if (move.type !== "compra") {
			warnings.add(`Proveedores: se omitió un movimiento de tipo "${move.type}"; revisa los pagos a mano.`);
			return;
		}

		const supplier = suppliers.find((item) => item.id === move.supplierId);
		if (!supplier) {
			warnings.add(`Una compra apunta a un proveedor que no existe (${move.supplierId}); se omitió.`);
			return;
		}

		const purchase: Purchase = {
			id: move.id,
			supplierId: supplier.id,
			date: move.date,
			concept: cleanText(move.concept) ?? cleanText(move.note) ?? "Compra",
			subtotal: roundMoney(move.subtotal ?? 0),
			shipping: roundMoney(move.shipping ?? 0),
			tax: roundMoney(move.iva ?? 0),
			ivaWithheld: optionalAmount(move.retIva),
			isrWithheld: optionalAmount(move.retIsr),
		};
		const total = getPurchaseTotal(purchase);
		if (move.amount !== undefined && Math.abs(roundMoney(move.amount) - total) > 0.01) {
			warnings.add(`Compra a ${supplier.name} (${move.date}): el total anterior (${move.amount}) no coincide con el calculado (${total}).`);
		}
		result.purchases.push(purchase);
		if (move.credit) return;

		const txn = txns.find((item) => item.ref === `sup:${move.id}`);
		if (txn) consumed.add(txn.id);
		const number = txn ? getFolioNumber(txn.folio, 0) : numbers.next();
		const transactionId = txn?.id ?? `mov-${number}`;

		result.transactions.push({
			id: transactionId,
			number,
			date: txn?.date ?? move.date,
			type: "Egreso",
			amount: total,
			category: txn?.category ?? "Compra de inventario",
			concept: cleanText(txn?.desc) ?? `Pago a ${supplier.name}`,
			automatic: true,
			projectId: cleanText(txn?.projectId ?? move.projectId),
		});
		result.payments.push({
			id: `pag-${transactionId}`,
			supplierId: supplier.id,
			date: txn?.date ?? move.date,
			amount: total,
			method: normalizeMethod(undefined, paymentMethods, "Transferencia", warnings, "Pagos a proveedores"),
			transactionId,
		});
	});

	return result;
}
