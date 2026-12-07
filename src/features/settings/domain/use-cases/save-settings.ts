import type { BusinessSettings } from "../models/business-settings";
import type { SettingsRepository } from "../repositories/settings-repository";

export class SaveSettingsUseCase {
	constructor(private readonly repository: SettingsRepository) {}

	execute(settings: BusinessSettings): Promise<BusinessSettings> {
		return this.repository.saveSettings({
			...settings,
			businessName: settings.businessName.trim(),
			slogan: settings.slogan.trim(),
			phone: settings.phone.trim(),
			rfc: settings.rfc.trim().toUpperCase(),
			address: settings.address.trim(),
		});
	}
}
