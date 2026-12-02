import { toIsoDate } from "../../../../core/lib/format-date";
import type { TaxesTotals } from "../../domain/models/taxes-totals";
import type { TaxPurchase } from "../../domain/models/tax-purchase";
import { buildTaxesCsv } from "./build-taxes-csv";

export function downloadTaxesCsv(
	purchases: TaxPurchase[],
	totals: TaxesTotals,
) {
	const csv = buildTaxesCsv(purchases, totals);
	const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
	const url = URL.createObjectURL(blob);
	const link = document.createElement("a");

	link.href = url;
	link.download = `impuestos-${toIsoDate(new Date())}.csv`;
	link.click();
	link.remove();
	URL.revokeObjectURL(url);
}
