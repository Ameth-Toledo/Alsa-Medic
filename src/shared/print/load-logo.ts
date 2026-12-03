import { DOCUMENT_LOGO_URL } from "./document-logo";

const LOGO_TIMEOUT_MS = 1500;

/** Espera a que el logo esté en caché; si tarda, imprime de todos modos. */
export function loadLogo() {
	return new Promise<void>((resolve) => {
		const image = new Image();
		const finish = () => resolve();
		image.onload = finish;
		image.onerror = finish;
		image.src = DOCUMENT_LOGO_URL;
		window.setTimeout(finish, LOGO_TIMEOUT_MS);
	});
}
