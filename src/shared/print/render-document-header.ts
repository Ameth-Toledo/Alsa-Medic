import { DOCUMENT_LOGO_URL } from "./document-logo";
import { escapeHtml } from "./escape-html";
import { formatDocumentContact } from "./format-document-contact";
import type { DocumentHeaderOptions } from "./models/document-header-options";

/** Membrete: logo y datos de la empresa a la izquierda, tipo y folio del documento a la derecha. */
export function renderDocumentHeader({
	brand,
	kicker,
	title,
	code,
	subtitle,
}: DocumentHeaderOptions) {
	const contact = formatDocumentContact(brand);

	return `<div class="pd-bar"></div>
<header class="pd-head">
<div class="pd-brand"><img class="pd-logo" src="${DOCUMENT_LOGO_URL}" alt="${escapeHtml(brand.businessName)}"><div><b>${escapeHtml(brand.businessName)}</b><span>${escapeHtml(brand.slogan)}</span>${contact ? `<small>${contact}</small>` : ""}</div></div>
<div class="pd-title"><em>${escapeHtml(kicker)}</em><h1>${escapeHtml(title)}</h1>${code ? `<div class="pd-code">${escapeHtml(code)}</div>` : ""}${subtitle ? `<small>${escapeHtml(subtitle)}</small>` : ""}</div>
</header>`;
}
