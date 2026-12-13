"use client";

import { useState, type FormEvent } from "react";
import { getErrorMessage } from "../../../../core/http/api-error";
import type { ChangePasswordErrors, ChangePasswordForm } from "../../domain/models/change-password-form";
import { changePasswordUseCase } from "../../di/auth-use-cases";

const EMPTY: ChangePasswordForm = { currentPassword: "", newPassword: "", confirmPassword: "" };

export function useChangePassword() {
	const [form, setForm] = useState<ChangePasswordForm>(EMPTY);
	const [errors, setErrors] = useState<ChangePasswordErrors>({});
	const [message, setMessage] = useState("");
	const [changed, setChanged] = useState(false);
	const [isBusy, setIsBusy] = useState(false);

	const updateForm = (patch: Partial<ChangePasswordForm>) => {
		setForm((current) => ({ ...current, ...patch }));
		setChanged(false);
		setMessage("");
	};

	const submit = async (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		if (isBusy) return;

		setIsBusy(true);
		setMessage("");
		setChanged(false);
		try {
			const result = await changePasswordUseCase.execute(form);
			if (result.status === "invalid") {
				setErrors(result.errors);
				return;
			}
			setErrors({});
			setForm(EMPTY);
			setChanged(true);
		} catch (caught) {
			setErrors({});
			setMessage(getErrorMessage(caught, "No se pudo cambiar la contraseña. Inténtalo de nuevo."));
		} finally {
			setIsBusy(false);
		}
	};

	return { form, errors, message, changed, isBusy, updateForm, submit };
}
