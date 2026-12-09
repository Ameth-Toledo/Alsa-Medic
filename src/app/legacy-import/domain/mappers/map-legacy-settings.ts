import type { BusinessSettings } from "../../../../features/settings/domain/models/business-settings";
import { cleanText } from "../clean-text";
import type { LegacyMeta } from "../models/legacy-meta";

const currencies = ["MXN", "USD", "EUR"] as const;

/** Solo lo que el sistema anterior sí guardaba: nombre, eslogan, moneda y categorías. */
export function mapLegacySettings(meta: LegacyMeta): Partial<BusinessSettings> {
	const currency = currencies.find((item) => item === meta.currency);
	return {
		...(cleanText(meta.business) ? { businessName: cleanText(meta.business) } : {}),
		...(cleanText(meta.tagline) ? { slogan: cleanText(meta.tagline) } : {}),
		...(currency ? { currency } : {}),
		...(meta.incomeCats?.length ? { incomeCategories: meta.incomeCats } : {}),
		...(meta.expenseCats?.length ? { expenseCategories: meta.expenseCats } : {}),
	};
}
