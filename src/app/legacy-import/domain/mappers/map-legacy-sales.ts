import { roundMoney } from "../../../../core/lib/round-money";
import type { Sale } from "../../../../features/sales/domain/models/sale";
import type { SaleConcept } from "../../../../features/sales/domain/models/sale-concept";
import type { SaleIncomeMovement } from "../../../../features/sales/domain/models/sale-income-movement";
import type { SalePayment } from "../../../../features/sales/domain/models/sale-payment";
import { salePaymentMethods } from "../../../../features/sales/domain/models/sale-payment-method";
import { cleanText } from "../clean-text";
import { getFolioNumber } from "../get-folio-number";
import type { LegacySale } from "../models/legacy-sale";
import type { LegacyTransaction } from "../models/legacy-transaction";
import type { MappedSales } from "../models/mapped-sales";
import type { MigrationLookups } from "../models/migration-lookups";
import type { MigrationWarnings } from "../models/migration-warnings";
import type { MovementNumbers } from "../models/movement-numbers";
import { normalizeMethod } from "../normalize-method";

/**
 * Cada abono se vuelve un pago de la venta y su ingreso en el libro. El ingreso
 * conserva el número MOV- que tenía, para poder rastrearlo.
 */
export function mapLegacySales(
	sales: LegacySale[],
	txns: LegacyTransaction[],
	lookups: MigrationLookups,
	numbers: MovementNumbers,
	consumed: Set<string>,
	warnings: MigrationWarnings,
): MappedSales {
	const incomes: SaleIncomeMovement[] = [];

	const mapped = sales.map((sale): Sale => {
		const project = sale.projectId ? lookups.projectNameById.get(sale.projectId) : undefined;
		const concepts = (sale.items ?? []).map(
			(item): SaleConcept => ({
				description: item.desc.trim(),
				type: (item.kind ?? "").toLowerCase() === "servicio" ? "Servicio" : "Producto",
				quantity: item.qty,
				unitPrice: item.price,
			}),
		);
		const client = sale.clientId ? lookups.clientNameById.get(sale.clientId) : undefined;
		if (!client) warnings.add(`Venta ${sale.folio}: no se encontró su cliente.`);

		const payments: SalePayment[] = [];
		(sale.movs ?? []).forEach((movement) => {
			if (movement.type !== "abono") {
				warnings.add(`Venta ${sale.folio}: se omitió un movimiento de tipo "${movement.type}".`);
				return;
			}

			const amount = roundMoney(movement.amount);
			payments.push({
				id: `${sale.folio}-${payments.length + 1}`,
				date: movement.date,
				amount,
				method: normalizeMethod(
					movement.method,
					salePaymentMethods,
					"Otro",
					warnings,
					`Abono de ${sale.folio}`,
				),
				reference: cleanText(movement.ref),
				note: cleanText(movement.note),
			});

			const txn = txns.find((item) => item.ref === `${sale.id}|${movement.id}`);
			if (txn) consumed.add(txn.id);
			const number = txn ? getFolioNumber(txn.folio, 0) : numbers.next();
			incomes.push({
				id: `ingreso-${number}`,
				folio: `MOV-${String(number).padStart(4, "0")}`,
				number,
				saleFolio: sale.folio,
				date: movement.date,
				amount,
				concept: `Abono ${sale.folio}`,
				project,
			});
		});

		return {
			folio: sale.folio,
			quotationFolio: cleanText(sale.quote),
			date: sale.date,
			client: client ?? "Cliente sin nombre",
			project,
			concepts,
			notes: cleanText(sale.notes),
			total: roundMoney(concepts.reduce((sum, concept) => sum + concept.quantity * concept.unitPrice, 0)),
			paid: roundMoney(payments.reduce((sum, payment) => sum + payment.amount, 0)),
			payments,
			creditNotes: [],
		};
	});

	return { sales: mapped, incomes };
}
