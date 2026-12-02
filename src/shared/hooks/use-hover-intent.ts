"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";

const OPEN_DELAY = 90;
const CLOSE_DELAY = 180;

/**
 * Detecta si el cursor está sobre un elemento, con un pequeño retraso al
 * entrar y al salir para que no parpadee. Solo cuenta el ratón: en pantallas
 * táctiles no hay "pasar el cursor".
 */
export function useHoverIntent(enabled: boolean) {
	const [hovering, setHovering] = useState(false);
	const timer = useRef<number | null>(null);

	const clear = useCallback(() => {
		if (timer.current !== null) window.clearTimeout(timer.current);
		timer.current = null;
	}, []);

	const schedule = useCallback(
		(next: boolean, delay: number) => {
			clear();
			timer.current = window.setTimeout(() => setHovering(next), delay);
		},
		[clear],
	);

	useEffect(() => {
		if (!enabled) {
			clear();
			setHovering(false);
		}
		return clear;
	}, [enabled, clear]);

	return {
		hovering: enabled && hovering,
		hoverProps: {
			onPointerEnter: (event: PointerEvent) => {
				if (enabled && event.pointerType === "mouse") schedule(true, OPEN_DELAY);
			},
			onPointerLeave: () => {
				if (enabled) schedule(false, CLOSE_DELAY);
			},
		},
	};
}
