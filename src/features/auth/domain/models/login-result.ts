import type { AuthSession } from "./auth-session";

/** Lo que pasa al intentar entrar. */
export type LoginResult =
	| { status: "signed-in"; session: AuthSession }
	/** La contraseña es correcta pero es la temporal: hay que cambiarla antes de entrar. */
	| { status: "change-password"; adminId: string }
	| { status: "invalid" };
