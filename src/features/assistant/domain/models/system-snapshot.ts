import type { AssistantMovement } from "./assistant-movement";
import type { AssistantProject } from "./assistant-project";
import type { AssistantSale } from "./assistant-sale";
import type { AssistantSupplier } from "./assistant-supplier";

/** Lo que el asistente necesita leer; la app lo arma con los datos de cada módulo. */
export interface SystemSnapshot {
	sales: AssistantSale[];
	projects: AssistantProject[];
	suppliers: AssistantSupplier[];
	movements: AssistantMovement[];
	creditIncome: number;
	creditPayments: number;
	inventoryCost: number;
}
