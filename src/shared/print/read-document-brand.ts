import { defaultDocumentBrand } from "./default-document-brand";
import type { DocumentBrand } from "./models/document-brand";

const SETTINGS_KEY = "alsa-medic-settings";

/** Lee los datos de la empresa de Configuración (copia local que deja la pantalla de Configuración y el shell de la app); si faltan, usa los de Alsa Medic. */
export function readDocumentBrand(): DocumentBrand {
	if (typeof localStorage === "undefined") return defaultDocumentBrand;

	try {
		const stored = localStorage.getItem(SETTINGS_KEY);
		if (!stored) return defaultDocumentBrand;

		const parsed = JSON.parse(stored) as Partial<DocumentBrand>;
		return {
			businessName: parsed.businessName || defaultDocumentBrand.businessName,
			slogan: parsed.slogan || defaultDocumentBrand.slogan,
			phone: parsed.phone ?? "",
			rfc: parsed.rfc ?? "",
			address: parsed.address ?? "",
			currency: parsed.currency || defaultDocumentBrand.currency,
		};
	} catch {
		return defaultDocumentBrand;
	}
}
