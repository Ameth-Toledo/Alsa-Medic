/** Pausa mínima entre maullidos al pasar el cursor, para que no moleste. */
export const HOVER_COOLDOWN_MS = 6000;

export type MeowTrigger = "hover" | "click";

export function canMeow({
	trigger,
	muted,
	isPlaying,
	now,
	lastMeowAt,
}: {
	trigger: MeowTrigger;
	muted: boolean;
	isPlaying: boolean;
	now: number;
	lastMeowAt: number | null;
}) {
	// Nunca se enciman dos maullidos.
	if (muted || isPlaying) return false;
	if (trigger === "click" || lastMeowAt === null) return true;
	return now - lastMeowAt >= HOVER_COOLDOWN_MS;
}
