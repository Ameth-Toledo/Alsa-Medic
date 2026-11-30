"use client";

import { useEffect, useRef, useState } from "react";
import { canMeow } from "../meow-rules";
import { MEOW_SOUND_URL } from "../meow-sound";
import type { MeowTrigger } from "../models/meow-trigger";

const MUTED_KEY = "alsa-medic-meow-muted";
const VOLUME = 0.35;

export function useMeow() {
	const [muted, setMuted] = useState(false);
	const audio = useRef<HTMLAudioElement | null>(null);
	const lastMeowAt = useRef<number | null>(null);

	useEffect(() => {
		if (!MEOW_SOUND_URL) return;

		const element = new Audio(MEOW_SOUND_URL);
		element.preload = "auto";
		element.volume = VOLUME;
		audio.current = element;

		try {
			setMuted(window.localStorage.getItem(MUTED_KEY) === "true");
		} catch {
			// Sin almacenamiento, el sonido queda activado.
		}

		return () => element.pause();
	}, []);

	const meow = (trigger: MeowTrigger) => {
		const element = audio.current;
		const now = Date.now();
		if (
			!element ||
			!canMeow({
				trigger,
				muted,
				isPlaying: !element.paused && !element.ended,
				now,
				lastMeowAt: lastMeowAt.current,
			})
		) {
			return;
		}

		element.currentTime = 0;
		// El navegador puede bloquear el sonido hasta que haya un clic o una tecla.
		// La pausa solo cuenta si de verdad llegó a sonar.
		element
			.play()
			.then(() => {
				lastMeowAt.current = now;
			})
			.catch(() => {});
	};

	const toggleMuted = () => {
		const next = !muted;
		if (next) audio.current?.pause();
		setMuted(next);
		try {
			window.localStorage.setItem(MUTED_KEY, String(next));
		} catch {
			// La preferencia solo durará en esta página.
		}
	};

	return { soundEnabled: MEOW_SOUND_URL !== null, muted, meow, toggleMuted };
}
