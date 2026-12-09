import type { LegacyClient } from "./legacy-client";
import type { LegacyCredit } from "./legacy-credit";
import type { LegacyMeta } from "./legacy-meta";
import type { LegacyProduct } from "./legacy-product";
import type { LegacyProject } from "./legacy-project";
import type { LegacyQuote } from "./legacy-quote";
import type { LegacySale } from "./legacy-sale";
import type { LegacyStockMove } from "./legacy-stock-move";
import type { LegacySupplier } from "./legacy-supplier";
import type { LegacySupplierMove } from "./legacy-supplier-move";
import type { LegacyTransaction } from "./legacy-transaction";

/** Respaldo (.json) del sistema anterior, con todas sus listas ya presentes. */
export interface LegacyBackup {
	meta: LegacyMeta;
	/** Último número usado de cada folio (`sale`, `client`, `tx`…). */
	seq: Record<string, number>;
	projects: LegacyProject[];
	clients: LegacyClient[];
	suppliers: LegacySupplier[];
	products: LegacyProduct[];
	stockMoves: LegacyStockMove[];
	sales: LegacySale[];
	txns: LegacyTransaction[];
	supMoves: LegacySupplierMove[];
	quotes: LegacyQuote[];
	credits: LegacyCredit[];
	/** Órdenes de compra: el sistema nuevo no las maneja. */
	pos: unknown[];
}
