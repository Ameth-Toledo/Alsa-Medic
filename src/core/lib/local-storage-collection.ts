/** Colección en el navegador con datos de ejemplo mientras no exista la API. */
export function createLocalStorageCollection<T>(key: string, seed: T[]) {
	return {
		read(): T[] {
			if (typeof window === "undefined") return [...seed];

			const stored = window.localStorage.getItem(key);
			if (!stored) return [...seed];

			try {
				const parsed: unknown = JSON.parse(stored);
				return Array.isArray(parsed) ? (parsed as T[]) : [...seed];
			} catch {
				return [...seed];
			}
		},

		write(items: T[]) {
			if (typeof window === "undefined") return;
			window.localStorage.setItem(key, JSON.stringify(items));
		},
	};
}
