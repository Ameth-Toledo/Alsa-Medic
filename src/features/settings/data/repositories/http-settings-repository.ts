import { unwrap } from "../../../../core/http/api-error";
import type { HttpClient } from "../../../../core/http/http-client";
import type { BusinessSettings } from "../../domain/models/business-settings";
import type { SettingsRepository } from "../../domain/repositories/settings-repository";
import type { SettingsApi } from "../models/settings-api";

const PATH = "/api/v1/settings";

export function toSettings(api: SettingsApi): BusinessSettings {
	return {
		businessName: api.business_name,
		slogan: api.slogan,
		phone: api.phone,
		rfc: api.rfc,
		address: api.address,
		currency: api.currency,
		theme: api.theme,
		incomeCategories: api.income_categories,
		expenseCategories: api.expense_categories,
	};
}

export class HttpSettingsRepository implements SettingsRepository {
	constructor(private readonly http: HttpClient) {}

	async getSettings(): Promise<BusinessSettings> {
		return toSettings(unwrap(await this.http.get<SettingsApi>(PATH), "No se pudo cargar la configuración."));
	}

	async saveSettings(settings: BusinessSettings): Promise<BusinessSettings> {
		const response = await this.http.put<SettingsApi>(PATH, {
			business_name: settings.businessName,
			slogan: settings.slogan,
			phone: settings.phone,
			rfc: settings.rfc,
			address: settings.address,
			currency: settings.currency,
			theme: settings.theme,
			income_categories: settings.incomeCategories,
			expense_categories: settings.expenseCategories,
		});

		return toSettings(unwrap(response, "No se pudo guardar la configuración."));
	}
}
