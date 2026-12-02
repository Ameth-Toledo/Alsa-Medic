import type { SupplierDetail } from "../../domain/models/supplier-detail";

export interface SupplierDetailData {
	/** `undefined` si el proveedor no existe. */
	detail?: SupplierDetail;
}
