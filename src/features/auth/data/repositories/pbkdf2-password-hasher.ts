import type { PasswordHasher } from "../../domain/repositories/password-hasher";

const ITERATIONS = 120_000;
const KEY_BITS = 256;
const SALT_BYTES = 16;

function toHex(bytes: Uint8Array) {
	return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

function fromHex(hex: string) {
	const bytes = new Uint8Array(hex.length / 2);
	for (let index = 0; index < bytes.length; index += 1) {
		bytes[index] = Number.parseInt(hex.slice(index * 2, index * 2 + 2), 16);
	}
	return bytes;
}

/** PBKDF2-SHA256 con la API de cifrado del navegador. */
export const pbkdf2PasswordHasher: PasswordHasher = {
	async hash(password, salt) {
		const key = await crypto.subtle.importKey(
			"raw",
			new TextEncoder().encode(password),
			"PBKDF2",
			false,
			["deriveBits"],
		);
		const bits = await crypto.subtle.deriveBits(
			{ name: "PBKDF2", hash: "SHA-256", salt: fromHex(salt), iterations: ITERATIONS },
			key,
			KEY_BITS,
		);
		return toHex(new Uint8Array(bits));
	},

	createSalt() {
		return toHex(crypto.getRandomValues(new Uint8Array(SALT_BYTES)));
	},
};
