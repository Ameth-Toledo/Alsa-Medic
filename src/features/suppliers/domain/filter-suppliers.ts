import { normalizeText } from "../../../core/lib/text";
import type { Supplier } from "./models/supplier";

export function filterSuppliers(suppliers: Supplier[], query: string) {
	const text = normalizeText(query);

	return suppliers.filter(
		(supplier) =>
			!text ||
			normalizeText(
				[
					supplier.name,
					supplier.contact,
					supplier.email,
					supplier.phone,
					supplier.rfc,
				].join(" "),
			).includes(text),
	);
}
