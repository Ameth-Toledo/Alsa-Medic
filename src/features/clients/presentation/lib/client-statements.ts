import { formatAmount } from "../../../../core/lib/format-amount";
import { formatFullDate } from "../../../../core/lib/format-full-date";
import { escapeHtml } from "../../../../shared/print/escape-html";
import { printDocument } from "../../../../shared/print/print-document";
import { readDocumentBrand } from "../../../../shared/print/read-document-brand";
import { renderDocumentFooter } from "../../../../shared/print/render-document-footer";
import { renderDocumentHeader } from "../../../../shared/print/render-document-header";
import { renderDocumentStats } from "../../../../shared/print/render-document-stats";
import { wrapDocument } from "../../../../shared/print/wrap-document";
import type { ClientsSummary } from "../../domain/models/clients-summary";
import type { ClientRow } from "../models/client-row";

function contactLine(row: ClientRow) {
	return [row.client.contact, row.client.phone, row.client.email]
		.filter(Boolean)
		.map(escapeHtml)
		.join(" · ");
}

function clientRows(rows: ClientRow[]) {
	return rows
		.map(
			(row) =>
				`<tr><td class="name">${escapeHtml(row.client.name)}</td><td>${contactLine(row) || "—"}</td><td class="n">${row.saleCount}</td><td class="n">${formatAmount(row.billed)}</td><td class="n ${row.balance > 0 ? "alert" : ""}">${formatAmount(row.balance)}</td></tr>`,
		)
		.join("");
}

export function printClientStatements(rows: ClientRow[], summary: ClientsSummary) {
	const brand = readDocumentBrand();
	const generatedOn = formatFullDate(new Date());
	const billed = rows.reduce((total, row) => total + row.billed, 0);

	return printDocument(
		wrapDocument(
			`${renderDocumentHeader({
				brand,
				kicker: "Cuentas por cobrar",
				title: "Estados de cuenta de clientes",
				subtitle: generatedOn,
			})}
${renderDocumentStats([
	{ label: "Clientes registrados", value: String(summary.count) },
	{ label: "Total por cobrar", value: formatAmount(summary.totalReceivable) },
	{ label: "Clientes con adeudo", value: String(summary.withDebt), tone: summary.withDebt > 0 ? "alert" : "default" },
])}
<table class="pd-table"><thead><tr><th>Cliente</th><th>Contacto</th><th class="n">Ventas</th><th class="n">Facturado</th><th class="n">Saldo (debe)</th></tr></thead><tbody>${clientRows(rows)}</tbody><tfoot><tr><td colspan="3">Total</td><td class="n">${formatAmount(billed)}</td><td class="n">${formatAmount(summary.totalReceivable)}</td></tr></tfoot></table>
<div class="pd-spacer"></div>
${renderDocumentFooter({ brand, label: "Estados de cuenta de clientes", generatedOn })}`,
		),
		{ title: `Estados de cuenta de clientes - ${brand.businessName}` },
	);
}
