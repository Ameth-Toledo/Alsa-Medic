import { describe, expect, it } from "vitest";
import type { PasswordRepository } from "../repositories/password-repository";
import { ChangePasswordUseCase } from "./change-password";

function fakeRepository(failWith?: Error) {
	const calls: Array<[string, string]> = [];
	const repository: PasswordRepository = {
		async changePassword(current, next) {
			calls.push([current, next]);
			if (failWith) throw failWith;
		},
	};

	return { repository, calls };
}

const form = { currentPassword: "V8aiP@@2ReM1", newPassword: "v8aiP2ReM1!!", confirmPassword: "v8aiP2ReM1!!" };

describe("ChangePasswordUseCase", () => {
	it("manda a la API la actual y la nueva, sin tocarlas", async () => {
		const { repository, calls } = fakeRepository();

		expect(await new ChangePasswordUseCase(repository).execute(form)).toEqual({ status: "changed" });
		expect(calls).toEqual([["V8aiP@@2ReM1", "v8aiP2ReM1!!"]]);
	});

	it("con datos inválidos no llama a la API", async () => {
		const { repository, calls } = fakeRepository();

		const result = await new ChangePasswordUseCase(repository).execute({ ...form, confirmPassword: "x" });

		expect(result.status).toBe("invalid");
		expect(calls).toHaveLength(0);
	});

	it("propaga el rechazo de la API (contraseña actual incorrecta)", async () => {
		const { repository } = fakeRepository(new Error("la contraseña actual no es correcta"));

		await expect(new ChangePasswordUseCase(repository).execute(form)).rejects.toThrow("actual no es correcta");
	});
});
