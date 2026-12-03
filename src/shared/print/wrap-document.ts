import { DOCUMENT_LOGO_URL } from "./document-logo";

/** Hoja de papel: marca de agua con el logo y el contenido encima. */
export function wrapDocument(content: string) {
	return `<div class="pd"><img class="pd-watermark" src="${DOCUMENT_LOGO_URL}" alt="">${content}</div>`;
}
