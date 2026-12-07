import { getSettingsUseCase, saveSettingsUseCase } from "../../di/settings-use-cases";
import type { BusinessSettings } from "../../domain/models/business-settings";
import type { ThemeMode } from "../../domain/models/theme-mode";

/** Clave que lee `readDocumentBrand` al imprimir: la impresión es síncrona y no puede esperar a la API. */
const PRINT_CACHE_KEY = "alsa-medic-settings";

function cacheSettingsForPrint(settings: BusinessSettings) {
	if (typeof localStorage === "undefined") return;
	localStorage.setItem(PRINT_CACHE_KEY, JSON.stringify(settings));
}

export async function loadSettings(): Promise<BusinessSettings> {
	const settings = await getSettingsUseCase.execute();
	cacheSettingsForPrint(settings);

	return settings;
}

export function applyTheme(theme: ThemeMode) {
	if (typeof document !== "undefined") {
		document.documentElement.classList.toggle("dark", theme === "dark");
	}
	// El tema se guarda también en el navegador para pintarlo antes de que cargue la API.
	if (typeof localStorage !== "undefined") {
		localStorage.setItem("theme", theme);
	}
}

/** Lanza el error de la API para que la vista lo muestre. */
export async function saveSettings(settings: BusinessSettings): Promise<BusinessSettings> {
	const saved = await saveSettingsUseCase.execute(settings);
	cacheSettingsForPrint(saved);
	applyTheme(saved.theme);

	return saved;
}
