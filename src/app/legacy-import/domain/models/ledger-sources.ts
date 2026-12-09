import type { LegacyClient } from "./legacy-client";
import type { LegacyCredit } from "./legacy-credit";
import type { LegacyProject } from "./legacy-project";
import type { LegacySale } from "./legacy-sale";
import type { LegacySupplier } from "./legacy-supplier";
import type { LegacySupplierMove } from "./legacy-supplier-move";

/** Registros ya limpios a los que los movimientos del libro pueden apuntar. */
export interface LedgerSources {
	clients: LegacyClient[];
	suppliers: LegacySupplier[];
	projects: LegacyProject[];
	sales: LegacySale[];
	purchases: LegacySupplierMove[];
	credits: LegacyCredit[];
}
