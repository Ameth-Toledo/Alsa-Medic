"use client";

import { useCallback, useEffect, useState } from "react";

/**
 * Carga datos de los repositorios ya en el navegador.
 * `load` debe ser estable (declarada fuera del componente).
 */
export function useLocalData<T>(load: () => T, errorMessage: string) {
	const [data, setData] = useState<T | null>(null);
	const [error, setError] = useState<string | null>(null);

	const reload = useCallback(() => {
		try {
			setData(load());
			setError(null);
		} catch {
			setError(errorMessage);
		}
	}, [load, errorMessage]);

	useEffect(() => {
		reload();
	}, [reload]);

	return { data, error, isLoading: data === null && error === null, reload };
}
