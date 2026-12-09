import type { MigrationData } from "../domain/models/migration-data";
import type { MigrationTargetPort } from "../domain/repositories/migration-target-port";
import {
	clearedStorageKeys,
	migrationStorageKeys,
	settingsStorageKey,
} from "./legacy-import-storage-keys";

const allKeys = [
	...Object.values(migrationStorageKeys),
	settingsStorageKey,
	...clearedStorageKeys,
];

function readSettings(): Record<string, unknown> {
	try {
		const stored = JSON.parse(localStorage.getItem(settingsStorageKey) ?? "{}");
		return typeof stored === "object" && stored !== null ? stored : {};
	} catch {
		return {};
	}
}

export const localStorageMigrationTarget: MigrationTargetPort = {
	readCurrentBackup() {
		const entries = allKeys.map((key) => {
			const stored = localStorage.getItem(key);
			return [key, stored === null ? null : JSON.parse(stored)];
		});
		return JSON.stringify(
			{ app: "alsa-medic", kind: "copia-antes-de-migrar", savedAt: new Date().toISOString(), data: Object.fromEntries(entries) },
			null,
			2,
		);
	},

	apply(data: MigrationData) {
		const previous = new Map(allKeys.map((key) => [key, localStorage.getItem(key)]));

		try {
			(Object.keys(migrationStorageKeys) as (keyof typeof migrationStorageKeys)[]).forEach((name) => {
				localStorage.setItem(migrationStorageKeys[name], JSON.stringify(data[name]));
			});
			localStorage.setItem(
				settingsStorageKey,
				JSON.stringify({ ...readSettings(), ...data.settings }),
			);
			clearedStorageKeys.forEach((key) => localStorage.setItem(key, "[]"));
		} catch (error) {
			previous.forEach((value, key) => {
				if (value === null) localStorage.removeItem(key);
				else localStorage.setItem(key, value);
			});
			throw error;
		}
	},
};
