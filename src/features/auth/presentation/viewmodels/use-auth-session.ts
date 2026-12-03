"use client";

import { useEffect, useState } from "react";
import { getCurrentSessionUseCase, logoutUseCase } from "../../di/auth-use-cases";
import type { AuthSession } from "../../domain/models/auth-session";

/**
 * Segunda capa de protección, ya dentro de la app (la primera es el script de
 * DashboardLayout.astro, que corre antes de pintar).
 *
 * - Da al menú lateral el nombre y correo de quien tiene la sesión.
 * - Si la sesión vence mientras la página sigue abierta (por ejemplo, se dejó
 *   abierta toda la noche), regresa al login justo en el momento en que vence.
 * - `logout` borra la sesión y regresa al login.
 */
export function useAuthSession() {
	const [session, setSession] = useState<AuthSession | null>(null);

	useEffect(() => {
		// Devuelve la sesión solo si sigue vigente; si ya venció, la borra.
		const current = getCurrentSessionUseCase.execute(Date.now());
		setSession(current);
		if (!current) return;

		// Temporizador hasta el vencimiento: al cumplirse, fuera de la app.
		const timer = window.setTimeout(
			() => window.location.replace("/login"),
			Math.max(0, current.expiresAt - Date.now()),
		);
		return () => window.clearTimeout(timer);
	}, []);

	return {
		session,
		logout: () => {
			// Borra la sesión del navegador; el guardián del layout bloqueará las páginas.
			logoutUseCase.execute();
			window.location.replace("/login");
		},
	};
}
