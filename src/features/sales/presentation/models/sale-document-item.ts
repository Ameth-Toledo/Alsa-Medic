import type { LucideIcon } from "lucide-react";

/** Un documento de la venta dentro de la carpeta. */
export interface SaleDocumentItem {
	id: "statement" | "ticket" | "quotation";
	name: string;
	/** Formato corto, p. ej. "PDF · Carta". */
	tag: string;
	Icon: LucideIcon;
	open: () => void;
}
