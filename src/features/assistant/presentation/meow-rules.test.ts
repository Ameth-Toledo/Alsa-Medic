import { describe, expect, it } from "vitest";
import { canMeow, HOVER_COOLDOWN_MS } from "./meow-rules";

const base = {
	trigger: "hover" as const,
	muted: false,
	isPlaying: false,
	now: 100_000,
	lastMeowAt: null,
};

describe("maullido de Kaláshnikov", () => {
	it("no suena silenciado ni mientras ya está sonando", () => {
		expect(canMeow({ ...base, muted: true, trigger: "click" })).toBe(false);
		expect(canMeow({ ...base, isPlaying: true, trigger: "click" })).toBe(false);
	});

	it("espera antes de repetirse al pasar el cursor", () => {
		expect(canMeow(base)).toBe(true);
		expect(canMeow({ ...base, lastMeowAt: base.now - 1000 })).toBe(false);
		expect(canMeow({ ...base, lastMeowAt: base.now - HOVER_COOLDOWN_MS })).toBe(true);
	});

	it("al hacer clic no aplica la pausa", () => {
		expect(canMeow({ ...base, trigger: "click", lastMeowAt: base.now - 1000 })).toBe(true);
	});
});
