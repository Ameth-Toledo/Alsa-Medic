import type { Supplier } from "../../../../features/suppliers/domain/models/supplier";
import { cleanText } from "../clean-text";
import { getFolioNumber } from "../get-folio-number";
import type { LegacySupplier } from "../models/legacy-supplier";

export function mapLegacySuppliers(suppliers: LegacySupplier[]): Supplier[] {
	return suppliers.map((supplier, index) => ({
		id: supplier.id,
		number: getFolioNumber(supplier.folio, index + 1),
		name: supplier.name.trim(),
		contact: cleanText(supplier.contact),
		phone: cleanText(supplier.phone),
		email: cleanText(supplier.email),
		rfc: cleanText(supplier.rfc),
		notes: cleanText(supplier.notes),
	}));
}
