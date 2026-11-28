"use client";

import { useEffect, useSyncExternalStore } from "react";

/**
 * Permite que una vista (otra isla de React) defina la ruta de la barra
 * superior con datos que solo se conocen en el navegador.
 */
export interface Breadcrumb {
	parentLabel: string;
	parentHref: string;
	current: string;
}

let breadcrumb: Breadcrumb | null = null;
const listeners = new Set<() => void>();

function publish(next: Breadcrumb | null) {
	breadcrumb = next;
	listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
	listeners.add(listener);
	return () => {
		listeners.delete(listener);
	};
}

export function useCurrentBreadcrumb() {
	return useSyncExternalStore(
		subscribe,
		() => breadcrumb,
		() => null,
	);
}

export function useBreadcrumb(
	parentLabel: string,
	parentHref: string,
	current: string | null,
) {
	useEffect(() => {
		if (!current) return;
		publish({ parentLabel, parentHref, current });
		return () => publish(null);
	}, [parentLabel, parentHref, current]);
}
