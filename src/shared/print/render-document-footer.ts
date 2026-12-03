import { escapeHtml } from "./escape-html";
import type { DocumentFooterOptions } from "./models/document-footer-options";

export function renderDocumentFooter({
	brand,
	label,
	generatedOn,
	thanks = "Gracias por su preferencia",
}: DocumentFooterOptions) {
	return `<footer class="pd-foot">
<div class="pd-thanks">${escapeHtml(thanks)}</div>
<div class="pd-foot-row"><span>${escapeHtml(brand.businessName)} · ${escapeHtml(label)}</span><span>Generado el ${escapeHtml(generatedOn)}</span></div>
</footer>`;
}
