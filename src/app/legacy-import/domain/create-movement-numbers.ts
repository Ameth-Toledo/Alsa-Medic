import { getFolioNumber } from "./get-folio-number";
import type { LegacyTransaction } from "./models/legacy-transaction";
import type { MovementNumbers } from "./models/movement-numbers";

/** Sigue después del folio MOV- más alto del respaldo. */
export function createMovementNumbers(txns: LegacyTransaction[]): MovementNumbers {
	let current = Math.max(0, ...txns.map((txn) => getFolioNumber(txn.folio, 0)));
	return { next: () => (current += 1) };
}
