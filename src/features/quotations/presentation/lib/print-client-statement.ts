import { formatAmount } from "../../../../core/lib/format-amount";
import { toIsoDate } from "../../../../core/lib/format-date";
import { escapeHtml } from "../../../../shared/print/escape-html";
import { printDocument } from "../../../../shared/print/print-document";
import { readDocumentBrand } from "../../../../shared/print/read-document-brand";
import { renderDocumentFooter } from "../../../../shared/print/render-document-footer";
import { renderDocumentHeader } from "../../../../shared/print/render-document-header";
import { wrapDocument } from "../../../../shared/print/wrap-document";
import { getQuotationTotals } from "../../domain/get-quotation-totals";
import type { QuotationClientStatement } from "../../domain/models/quotation-client-statement";
import { formatQuotationDate, formatQuotationLongDate } from "../format-quotation-date";

/** Estado de cuenta del cliente: ventas con saldo y cotizaciones emitidas. */
export function printClientStatement(statement: QuotationClientStatement) {
	const brand = readDocumentBrand();
	const generatedOn = formatQuotationLongDate(toIsoDate(new Date()));
	const salesRows = statement.sales.length
		? statement.sales
				.map(
					(sale) =>
						`<tr><td>${escapeHtml(sale.folio)}</td><td>${escapeHtml(formatQuotationDate(sale.date))}</td><td class="n">${formatAmount(sale.total)}</td><td class="n">${formatAmount(sale.paid)}</td><td class="n desc">${formatAmount(sale.balance)}</td></tr>`,
				)
				.join("")
		: `<tr><td colspan="5">Sin ventas registradas.</td></tr>`;
	const quotationRows = statement.quotations.length
		? statement.quotations
				.map(
					(quotation) =>
						`<tr><td>${escapeHtml(quotation.folio)}</td><td>${escapeHtml(formatQuotationDate(quotation.date))}</td><td>${escapeHtml(quotation.status)}${quotation.saleFolio ? ` · ${escapeHtml(quotation.saleFolio)}` : ""}</td><td class="n">${formatAmount(getQuotationTotals(quotation.lines, quotation.ivaRate).total)}</td></tr>`,
				)
				.join("")
		: `<tr><td colspan="4">Sin cotizaciones.</td></tr>`;

	return printDocument(
		wrapDocument(`${renderDocumentHeader({ brand, kicker: "Cuentas por cobrar", title: "Estado de cuenta", code: statement.clientName, subtitle: generatedOn })}
<div class="pd-info"><div class="pd-box"><h4>Cliente</h4><p class="name">${escapeHtml(statement.clientName)}</p></div><div class="pd-box"><h4>Resumen</h4><p>Ventas: <b>${statement.sales.length}</b></p><p>Cotizaciones: <b>${statement.quotations.length}</b></p></div></div>
<div class="pd-label">Ventas</div>
<table class="pd-table"><thead><tr><th>Folio</th><th>Fecha</th><th class="n">Total</th><th class="n">Abonado</th><th class="n">Saldo</th></tr></thead><tbody>${salesRows}</tbody></table>
<div class="pd-totals"><div class="pd-totbox"><div class="row"><span>Facturado</span><span>${formatAmount(statement.billed)}</span></div><div class="row"><span>Abonado</span><span>${formatAmount(statement.paid)}</span></div><div class="row grand"><span>Saldo pendiente</span><span>${formatAmount(statement.balance)}</span></div></div></div>
<div class="pd-label">Cotizaciones</div>
<table class="pd-table"><thead><tr><th>Folio</th><th>Fecha</th><th>Estado</th><th class="n">Total</th></tr></thead><tbody>${quotationRows}</tbody></table>
<div class="pd-legal">Precios en ${escapeHtml(brand.currency)}. Las cotizaciones no generan saldo hasta convertirse en venta.</div>
<div class="pd-spacer"></div>
${renderDocumentFooter({ brand, label: `Estado de cuenta ${statement.clientName}`, generatedOn })}`),
		{ title: `Estado de cuenta ${statement.clientName} - ${brand.businessName}` },
	);
}
