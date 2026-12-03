"use client";

import { useEffect, useState, type FormEvent } from "react";
import { getSafeNextPath } from "../../../../core/lib/get-safe-next-path";
import {
	changePasswordUseCase,
	getCurrentSessionUseCase,
	loginUseCase,
} from "../../di/auth-use-cases";
import type { ChangePasswordErrors } from "../../domain/models/change-password-errors";
import type { ChangePasswordForm } from "../../domain/models/change-password-form";
import type { LoginForm } from "../../domain/models/login-form";
import type { LoginFormErrors } from "../../domain/models/login-form-errors";
import { validateLoginForm } from "../../domain/validate-login-form";
import { validateNewPassword } from "../../domain/validate-new-password";
import type { LoginStep } from "../models/login-step";

const MAX_ATTEMPTS = 5;
const LOCK_MS = 30_000;

function nextPath() {
	return getSafeNextPath(new URLSearchParams(window.location.search).get("next"));
}

/** Estado de la pantalla de acceso: entrar, cambiar la contraseña temporal y bloqueo por intentos. */
export function useLogin() {
	const [step, setStep] = useState<LoginStep>("login");
	const [form, setForm] = useState<LoginForm>({ email: "", password: "" });
	const [errors, setErrors] = useState<LoginFormErrors>({});
	const [change, setChange] = useState<ChangePasswordForm>({ password: "", confirmation: "" });
	const [changeErrors, setChangeErrors] = useState<ChangePasswordErrors>({});
	const [pendingAdminId, setPendingAdminId] = useState<string | null>(null);
	const [message, setMessage] = useState("");
	const [isBusy, setIsBusy] = useState(false);
	const [failedAttempts, setFailedAttempts] = useState(0);
	const [lockedUntil, setLockedUntil] = useState(0);
	const [now, setNow] = useState(() => Date.now());

	// Si ya hay sesión, no tiene sentido ver el login.
	useEffect(() => {
		if (getCurrentSessionUseCase.execute(Date.now())) window.location.replace(nextPath());
	}, []);

	// Cuenta regresiva del bloqueo.
	useEffect(() => {
		if (lockedUntil <= Date.now()) return;
		const timer = window.setInterval(() => setNow(Date.now()), 1000);
		return () => window.clearInterval(timer);
	}, [lockedUntil]);

	const lockSeconds = Math.max(0, Math.ceil((lockedUntil - now) / 1000));

	const submitLogin = async (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		if (isBusy || lockSeconds > 0) return;

		const nextErrors = validateLoginForm(form);
		setErrors(nextErrors);
		setMessage("");
		if (Object.keys(nextErrors).length > 0) return;

		setIsBusy(true);
		try {
			const result = await loginUseCase.execute(form, Date.now());
			if (result.status === "signed-in") {
				window.location.replace(nextPath());
				return;
			}
			if (result.status === "change-password") {
				setPendingAdminId(result.adminId);
				setStep("change-password");
				setFailedAttempts(0);
				return;
			}

			const attempts = failedAttempts + 1;
			setFailedAttempts(attempts);
			setForm((current) => ({ ...current, password: "" }));
			if (attempts >= MAX_ATTEMPTS) {
				setLockedUntil(Date.now() + LOCK_MS);
				setNow(Date.now());
				setFailedAttempts(0);
				setMessage("Demasiados intentos. Espera un momento antes de volver a intentar.");
			} else {
				setMessage("El correo o la contraseña no son correctos.");
			}
		} catch {
			setMessage("No se pudo iniciar sesión. Inténtalo de nuevo.");
		} finally {
			setIsBusy(false);
		}
	};

	const submitChange = async (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		if (isBusy || !pendingAdminId) return;

		const nextErrors = validateNewPassword(change);
		setChangeErrors(nextErrors);
		setMessage("");
		if (Object.keys(nextErrors).length > 0) return;
		if (change.password === form.password) {
			setChangeErrors({ password: "Usa una contraseña distinta de la temporal." });
			return;
		}

		setIsBusy(true);
		try {
			await changePasswordUseCase.execute(pendingAdminId, change.password, Date.now());
			window.location.replace(nextPath());
		} catch {
			setMessage("No se pudo guardar la contraseña. Inténtalo de nuevo.");
			setIsBusy(false);
		}
	};

	return {
		step,
		form,
		errors,
		change,
		changeErrors,
		message,
		isBusy,
		lockSeconds,
		updateForm: (patch: Partial<LoginForm>) => setForm((current) => ({ ...current, ...patch })),
		updateChange: (patch: Partial<ChangePasswordForm>) =>
			setChange((current) => ({ ...current, ...patch })),
		submitLogin,
		submitChange,
		backToLogin: () => {
			setStep("login");
			setPendingAdminId(null);
			setChange({ password: "", confirmation: "" });
			setChangeErrors({});
			setForm((current) => ({ ...current, password: "" }));
		},
	};
}
