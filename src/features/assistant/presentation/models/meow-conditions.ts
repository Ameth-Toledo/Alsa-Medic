import type { MeowTrigger } from "./meow-trigger";

export interface MeowConditions {
	trigger: MeowTrigger;
	muted: boolean;
	isPlaying: boolean;
	now: number;
	lastMeowAt: number | null;
}
