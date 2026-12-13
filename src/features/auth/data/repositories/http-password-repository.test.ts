import { describe, expect, it } from "vitest";
import { ApiError } from "../../../../core/http/api-error";
import { createRecordingHttpClient, failure, ok } from "../../../../core/http/recording-http-client";
import { HttpPasswordRepository } from "./http-password-repository";

describe("HttpPasswordRepository", () => {
	it("hace POST con los nombres de campo de la API", async () => {
		const { http, calls } = createRecordingHttpClient(() => ok(null, 204));

		await new HttpPasswordRepository(http).changePassword("V8aiP@@2ReM1", "v8aiP2ReM1!!");

		expect(calls).toEqual([
			{
				method: "POST",
				path: "/api/v1/auth/change-password",
				body: { current_password: "V8aiP@@2ReM1", new_password: "v8aiP2ReM1!!" },
			},
		]);
	});

	it("muestra el motivo que da la API", async () => {
		const { http } = createRecordingHttpClient(() => failure(400, "la contraseña actual no es correcta"));

		const error = await new HttpPasswordRepository(http).changePassword("mal", "Nueva12345").catch((e) => e);

		expect(error).toBeInstanceOf(ApiError);
		expect(error.message).toBe("la contraseña actual no es correcta");
	});
});
