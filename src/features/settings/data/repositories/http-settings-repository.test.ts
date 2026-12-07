import { describe, expect, it } from "vitest";
import { createRecordingHttpClient, failure, ok } from "../../../../core/http/recording-http-client";
import { HttpSettingsRepository } from "./http-settings-repository";

const api = {
	business_name: "Alsa Medic",
	slogan: "Soluciones",
	phone: "",
	rfc: "ABC010101XYZ",
	address: "",
	currency: "MXN",
	theme: "dark",
	income_categories: ["Ventas"],
	expense_categories: ["Nómina"],
};

describe("HttpSettingsRepository", () => {
	it("adapta la configuración con sus categorías", async () => {
		const { http } = createRecordingHttpClient(() => ok(api));

		expect(await new HttpSettingsRepository(http).getSettings()).toEqual({
			businessName: "Alsa Medic",
			slogan: "Soluciones",
			phone: "",
			rfc: "ABC010101XYZ",
			address: "",
			currency: "MXN",
			theme: "dark",
			incomeCategories: ["Ventas"],
			expenseCategories: ["Nómina"],
		});
	});

	it("guarda con PUT mandando todos los campos, como exige la API", async () => {
		const { http, calls } = createRecordingHttpClient(() => ok(api));

		await new HttpSettingsRepository(http).saveSettings({
			businessName: "Alsa Medic",
			slogan: "Soluciones",
			phone: "",
			rfc: "ABC010101XYZ",
			address: "",
			currency: "MXN",
			theme: "dark",
			incomeCategories: ["Ventas"],
			expenseCategories: ["Nómina"],
		});

		expect(calls[0]).toEqual({ method: "PUT", path: "/api/v1/settings", body: api });
	});

	it("propaga el motivo de un rechazo", async () => {
		const { http } = createRecordingHttpClient(() => failure(400, "el RFC no tiene un formato válido"));

		await expect(new HttpSettingsRepository(http).getSettings()).rejects.toThrow("RFC");
	});
});
