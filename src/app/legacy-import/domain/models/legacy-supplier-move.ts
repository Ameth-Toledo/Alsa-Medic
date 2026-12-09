import type { LegacySupplierMoveItem } from "./legacy-supplier-move-item";

export interface LegacySupplierMove {
	id: string;
	supplierId: string;
	type: string;
	concept?: string;
	items?: LegacySupplierMoveItem[];
	subtotal?: number;
	shipping?: number;
	ivaRate?: number;
	iva?: number;
	retIvaRate?: number;
	retIva?: number;
	retIsrRate?: number;
	retIsr?: number;
	amount?: number;
	/** `true` si la compra quedó a crédito (sin pagar). */
	credit?: boolean;
	date: string;
	note?: string;
	projectId?: string;
}
