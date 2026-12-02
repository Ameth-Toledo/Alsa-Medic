"use client";

import { useEffect, useState } from "react";
import { getCurrentSessionUseCase, logoutUseCase } from "../../di/auth-use-cases";
import type { AuthSession } from "../../domain/models/auth-session";

/** Sesión abierta y salida; si la sesión vence mientras se usa la app, vuelve al login. */
export function useAuthSession() {
	const [session, setSession] = useState<AuthSession | null>(null);

	useEffect(() => {
		const current = getCurrentSessionUseCase.execute(Date.now());
		setSession(current);
		if (!current) return;

		const timer = window.setTimeout(
			() => window.location.replace("/login"),
			Math.max(0, current.expiresAt - Date.now()),
		);
		return () => window.clearTimeout(timer);
	}, []);

	return {
		session,
		logout: () => {
			logoutUseCase.execute();
			window.location.replace("/login");
		},
	};
}
