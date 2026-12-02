"use client";

import { useEffect, useSyncExternalStore } from "react";
import type { Breadcrumb } from "./models/breadcrumb";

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
		// Sin título actual se limpia la ruta que pudiera venir de la vista anterior.
		publish(current ? { parentLabel, parentHref, current } : null);
		return () => publish(null);
	}, [parentLabel, parentHref, current]);
}
