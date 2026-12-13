import type { ChangePasswordErrors, ChangePasswordForm } from "../models/change-password-form";
import type { PasswordRepository } from "../repositories/password-repository";
import { validateChangePassword } from "../validate-change-password";

export type ChangePasswordResult = { status: "invalid"; errors: ChangePasswordErrors } | { status: "changed" };

export class ChangePasswordUseCase {
	constructor(private readonly passwords: PasswordRepository) {}

	async execute(form: ChangePasswordForm): Promise<ChangePasswordResult> {
		const errors = validateChangePassword(form);
		if (Object.keys(errors).length > 0) return { status: "invalid", errors };

		await this.passwords.changePassword(form.currentPassword, form.newPassword);
		return { status: "changed" };
	}
}
