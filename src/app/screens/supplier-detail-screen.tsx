"use client";

import SupplierDetailView from "../../features/suppliers/presentation/views/supplier-detail-view";
import { supplierLedgerActions } from "../di/supplier-ledger-use-cases";

export default function SupplierDetailScreen() {
	return <SupplierDetailView ledgerActions={supplierLedgerActions} />;
}
