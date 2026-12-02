"use client";

import { useState, type PointerEvent } from "react";
import type { KalashnikovMood } from "../models/kalashnikov-mood";

/** Qué tan cerca está el cursor o el foco, para animar a la mascota. */
export function useMascotProximity(isThinking: boolean, onCursorNear: () => void) {
	const [isNear, setIsNear] = useState(false);
	const mood: KalashnikovMood = isThinking ? "thinking" : isNear ? "happy" : "idle";

	return {
		mood,
		onPointerEnter: (event: PointerEvent) => {
			setIsNear(true);
			// Al tocar la pantalla ya suena con el clic.
			if (event.pointerType === "mouse") onCursorNear();
		},
		onPointerLeave: () => setIsNear(false),
		onFocus: () => setIsNear(true),
		onBlur: () => setIsNear(false),
	};
}
