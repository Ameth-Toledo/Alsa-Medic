"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Carga datos de la API. `load` debe ser estable (declarada fuera del componente).
 * Al recargar conserva los datos anteriores hasta que llegan los nuevos, y descarta
 * las respuestas que llegan tarde si ya se pidió otra carga.
 */
export function useRemoteData<T>(load: () => Promise<T>, errorMessage: string) {
	const [data, setData] = useState<T | null>(null);
	const [error, setError] = useState<string | null>(null);
	const latest = useRef(0);

	const reload = useCallback(async () => {
		const request = ++latest.current;
		setError(null);

		try {
			const result = await load();
			if (request === latest.current) setData(result);
		} catch {
			if (request !== latest.current) return;
			setData(null);
			setError(errorMessage);
		}
	}, [load, errorMessage]);

	useEffect(() => {
		void reload();
	}, [reload]);

	/** Reintento tras un error: muestra la carga antes de volver a leer. */
	const retry = useCallback(() => {
		setError(null);
		window.setTimeout(() => void reload(), 150);
	}, [reload]);

	return { data, error, isLoading: data === null && error === null, reload, retry };
}
