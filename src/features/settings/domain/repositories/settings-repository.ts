import type { BusinessSettings } from "../models/business-settings";

export interface SettingsRepository {
	getSettings(): Promise<BusinessSettings>;
	/** Reemplaza toda la configuración; las categorías de ingreso y egreso las usa Movimientos. */
	saveSettings(settings: BusinessSettings): Promise<BusinessSettings>;
}
