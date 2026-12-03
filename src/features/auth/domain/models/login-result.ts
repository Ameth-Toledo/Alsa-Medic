import type { AuthSession } from "./auth-session";

/** Lo que pasa al intentar entrar. */
export type LoginResult =
	| { status: "signed-in"; session: AuthSession }
	| { status: "invalid" };
