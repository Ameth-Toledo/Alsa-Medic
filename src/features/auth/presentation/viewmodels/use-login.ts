"use client";

import { useEffect, useState, type FormEvent } from "react";
import { getSafeNextPath } from "../../../../core/lib/get-safe-next-path";
import { getCurrentSessionUseCase, loginUseCase } from "../../di/auth-use-cases";
import type { LoginForm } from "../../domain/models/login-form";
import type { LoginFormErrors } from "../../domain/models/login-form-errors";
import { validateLoginForm } from "../../domain/validate-login-form";

const MAX_ATTEMPTS = 5;
const LOCK_MS = 30_000;

function nextPath() {
	return getSafeNextPath(new URLSearchParams(window.location.search).get("next"));
}

/** Estado de la pantalla de acceso y bloqueo por intentos. */
export function useLogin() {
	const [form, setForm] = useState<LoginForm>({ email: "", password: "" });
	const [errors, setErrors] = useState<LoginFormErrors>({});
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

	return {
		form,
		errors,
		message,
		isBusy,
		lockSeconds,
		updateForm: (patch: Partial<LoginForm>) => setForm((current) => ({ ...current, ...patch })),
		submitLogin,
	};
}
