import { roundMoney } from "../../../../core/lib/round-money";
import type { Transaction } from "../../../../features/transactions/domain/models/transaction";
import { cleanText } from "../clean-text";
import { getFolioNumber } from "../get-folio-number";
import type { LegacyTransaction } from "../models/legacy-transaction";
import type { MigrationWarnings } from "../models/migration-warnings";
import type { MovementNumbers } from "../models/movement-numbers";

/**
 * Lo que queda del libro después de reconstruir lo automático: los movimientos
 * que la persona capturó a mano. Un automático que no se reconoce se conserva
 * como manual para no perder dinero del libro.
 */
export function mapLegacyManualTransactions(
	txns: LegacyTransaction[],
	consumed: Set<string>,
	numbers: MovementNumbers,
	warnings: MigrationWarnings,
): Transaction[] {
	return txns
		.filter((txn) => !consumed.has(txn.id))
		.map((txn): Transaction => {
			if (txn.auto) {
				warnings.add(`Movimiento ${txn.folio} (${txn.desc ?? txn.category}): era automático y no se pudo enlazar; se importó como manual.`);
			}

			return {
				id: txn.id,
				number: /\d/.test(txn.folio) ? getFolioNumber(txn.folio, 0) : numbers.next(),
				date: txn.date,
				type: txn.type.toLowerCase() === "ingreso" ? "Ingreso" : "Egreso",
				amount: roundMoney(txn.amount),
				category: txn.category,
				concept: cleanText(txn.desc) ?? txn.category,
				automatic: false,
				projectId: cleanText(txn.projectId),
			};
		});
}
