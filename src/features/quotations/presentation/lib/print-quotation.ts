import { formatAmount } from "../../../../core/lib/format-amount";
import { toIsoDate } from "../../../../core/lib/format-date";
import { escapeHtml } from "../../../../shared/print/escape-html";
import { printDocument } from "../../../../shared/print/print-document";
import { readDocumentBrand } from "../../../../shared/print/read-document-brand";
import { renderDocumentFooter } from "../../../../shared/print/render-document-footer";
import { renderDocumentHeader } from "../../../../shared/print/render-document-header";
import { wrapDocument } from "../../../../shared/print/wrap-document";
import { getQuotationTotals } from "../../domain/get-quotation-totals";
import { getQuotationValidUntil } from "../../domain/get-quotation-valid-until";
import type { Quotation } from "../../domain/models/quotation";
import { formatQuotationDate, formatQuotationLongDate } from "../format-quotation-date";

/** Cotización para el cliente, con el logo y los datos de la empresa. */
export function printQuotation(quotation: Quotation) {
	const brand = readDocumentBrand();
	const totals = getQuotationTotals(quotation.lines, quotation.ivaRate);
	const validUntil = getQuotationValidUntil(quotation.date, quotation.validityDays);
	const generatedOn = formatQuotationLongDate(toIsoDate(new Date()));
	const rows = quotation.lines
		.map(
			(line) =>
				`<tr><td class="desc">${escapeHtml(line.description)}</td><td class="n">${line.quantity}</td><td class="n">${formatAmount(line.unitPrice)}</td><td class="n">${formatAmount(line.quantity * line.unitPrice)}</td></tr>`,
		)
		.join("");

	return printDocument(
		wrapDocument(`${renderDocumentHeader({ brand, kicker: "Cotización", title: `Cotización ${quotation.folio}`, code: quotation.folio, subtitle: formatQuotationLongDate(quotation.date) })}
<div class="pd-info"><div class="pd-box"><h4>Cliente</h4><p class="name">${escapeHtml(quotation.clientName)}</p></div><div class="pd-box"><h4>Datos del documento</h4><p>Folio: <b>${escapeHtml(quotation.folio)}</b></p><p>Fecha: ${escapeHtml(formatQuotationDate(quotation.date))}</p><p>Vigencia: ${quotation.validityDays} días (hasta ${escapeHtml(formatQuotationDate(validUntil))})</p></div></div>
<table class="pd-table"><thead><tr><th>Descripción</th><th class="n">Cant.</th><th class="n">Precio</th><th class="n">Importe</th></tr></thead><tbody>${rows}</tbody></table>
<div class="pd-totals"><div class="pd-totbox"><div class="row"><span>Subtotal</span><span>${formatAmount(totals.subtotal)}</span></div>${totals.iva > 0 ? `<div class="row"><span>IVA (${quotation.ivaRate}%)</span><span>${formatAmount(totals.iva)}</span></div>` : ""}<div class="row grand"><span>Total</span><span>${formatAmount(totals.total)}</span></div></div></div>
${quotation.notes ? `<div class="pd-notes"><b>Condiciones:</b> ${escapeHtml(quotation.notes)}</div>` : ""}
<div class="pd-legal">Precios en ${escapeHtml(brand.currency)}${totals.iva > 0 ? ", IVA incluido en el total" : ", sin IVA"}. Cotización válida hasta el ${escapeHtml(formatQuotationLongDate(validUntil))}.</div>
<div class="pd-spacer"></div>
${renderDocumentFooter({ brand, label: `Cotización ${quotation.folio}`, generatedOn })}`),
		{ title: `Cotización ${quotation.folio} - ${brand.businessName}` },
	);
}
