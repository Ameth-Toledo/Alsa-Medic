export interface LegacyTransaction {
	id: string;
	folio: string;
	date: string;
	/** El sistema anterior las genera solas (abonos, compras, créditos). */
	auto?: boolean;
	type: string;
	amount: number;
	category: string;
	desc?: string;
	projectId?: string;
	clientId?: string;
	supplierId?: string;
	method?: string;
	/** Qué la originó: `venta|abono`, `sup:`, `cred:` o `credpay:`. */
	ref?: string;
}
