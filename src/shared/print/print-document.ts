import { documentStyles, PRINT_BODY_CLASS, PRINT_ROOT_ID } from "./document-styles";
import { loadLogo } from "./load-logo";
import type { PrintDocumentOptions } from "./models/print-document-options";
import type { PrintStyle } from "./models/print-style";

const BASE_STYLE: PrintStyle = { id: "pd-print-styles", css: documentStyles };
const SAFETY_CLEANUP_MS = 120000;

function ensureStyle({ id, css }: PrintStyle) {
	if (document.getElementById(id)) return;
	const style = document.createElement("style");
	style.id = id;
	style.textContent = css;
	document.head.appendChild(style);
}

function getRoot() {
	const existing = document.getElementById(PRINT_ROOT_ID);
	if (existing) return existing;
	const root = document.createElement("div");
	root.id = PRINT_ROOT_ID;
	document.body.appendChild(root);
	return root;
}

/**
 * Imprime (o guarda como PDF) un documento en HTML, con el logo ya cargado.
 * `title` es el nombre con el que el navegador sugiere guardar el PDF.
 */
export async function printDocument(html: string, options: PrintDocumentOptions = {}) {
	if (typeof window === "undefined") return;

	[BASE_STYLE, ...(options.styles ?? [])].forEach(ensureStyle);
	const previousTitle = document.title;
	if (options.title) document.title = options.title;
	const root = getRoot();
	root.innerHTML = html;
	document.body.classList.add(PRINT_BODY_CLASS);

	let cleaned = false;
	const done = () => {
		if (cleaned) return;
		cleaned = true;
		document.body.classList.remove(PRINT_BODY_CLASS);
		document.title = previousTitle;
		root.innerHTML = "";
		window.removeEventListener("afterprint", done);
	};

	window.addEventListener("afterprint", done);
	window.setTimeout(done, SAFETY_CLEANUP_MS);

	await loadLogo();
	window.setTimeout(() => {
		try {
			window.print();
		} catch {
			done();
		}
	}, 90);
}
