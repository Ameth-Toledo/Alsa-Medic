import type { MeowConditions } from "./models/meow-conditions";

/** Pausa mínima entre maullidos al pasar el cursor, para que no moleste. */
export const HOVER_COOLDOWN_MS = 6000;

export function canMeow({
	trigger,
	muted,
	isPlaying,
	now,
	lastMeowAt,
}: MeowConditions) {
	// Nunca se enciman dos maullidos.
	if (muted || isPlaying) return false;
	if (trigger === "click" || lastMeowAt === null) return true;
	return now - lastMeowAt >= HOVER_COOLDOWN_MS;
}
