import { escapeHtml } from "./escape-html";
import type { DocumentStat } from "./models/document-stat";

/** Tarjetas de resumen en una fila. */
export function renderDocumentStats(stats: DocumentStat[]) {
	return `<div class="pd-stats">${stats
		.map(
			(stat) =>
				`<div class="pd-stat"><span>${escapeHtml(stat.label)}</span><b${stat.tone === "alert" ? ' class="alert"' : ""}>${escapeHtml(stat.value)}</b></div>`,
		)
		.join("")}</div>`;
}
