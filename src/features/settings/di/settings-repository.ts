import { httpClient } from "../../../core/http/di/http-client";
import { HttpSettingsRepository } from "../data/repositories/http-settings-repository";
import type { SettingsRepository } from "../domain/repositories/settings-repository";

export const settingsRepository: SettingsRepository = new HttpSettingsRepository(httpClient);
