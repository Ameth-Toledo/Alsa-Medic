import type { Supplier } from "../../domain/models/supplier";
import type { PurchaseFormOptions } from "./purchase-form-options";

export interface PurchaseModalProps extends PurchaseFormOptions {
	supplier: Supplier;
}
