"use client";

import { useEffect, useRef, useState } from "react";
import type { KalashnikovMood } from "../models/kalashnikov-mood";

/** Piensa mientras consulta y se alegra un momento al responder. */
export function useReplyMood(isThinking: boolean): KalashnikovMood {
	const [isHappy, setIsHappy] = useState(false);
	const wasThinking = useRef(false);

	useEffect(() => {
		const justAnswered = wasThinking.current && !isThinking;
		wasThinking.current = isThinking;
		if (!justAnswered) return;

		setIsHappy(true);
		const timer = window.setTimeout(() => setIsHappy(false), 1500);
		return () => {
			window.clearTimeout(timer);
			setIsHappy(false);
		};
	}, [isThinking]);

	if (isThinking) return "thinking";
	return isHappy ? "happy" : "idle";
}
