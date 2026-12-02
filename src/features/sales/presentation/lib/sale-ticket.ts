import { formatAmount } from "@/core/lib/format-amount";
import { DOCUMENT_LOGO_URL } from "@/shared/print/document-logo";
import { escapeHtml } from "@/shared/print/escape-html";
import { formatDocumentContact } from "@/shared/print/format-document-contact";
import { printDocument } from "@/shared/print/print-document";
import { readDocumentBrand } from "@/shared/print/read-document-brand";
import type { Sale } from "../../domain/models/sale";
import { getSaleBalance, getSaleCredit } from "../../domain/sale-status-rules";
import { formatSaleShortDate } from "../format-sale-date";

/**
 * Ticket de 80 mm en blanco y negro: se imprime en impresoras térmicas, así que
 * el logo va en escala de grises y no hay colores.
 */
const TICKET_STYLE = {
	id: "sale-ticket-styles",
	css: `.tk-receipt{width:74mm;margin:0 auto;color:#000;background:#fff;font-family:"Courier New",Courier,monospace;font-size:11.5px;line-height:1.4;padding:4px 3px}
.tk-receipt *{color:#000!important;-webkit-print-color-adjust:economy;print-color-adjust:economy}
.tk-logo{width:68px;height:68px;object-fit:contain;display:block;margin:0 auto 6px;filter:grayscale(1) contrast(1.6)}
.tk-biz{text-align:center;font-family:Arial,Helvetica,sans-serif;font-weight:900;font-size:19px;letter-spacing:.16em;text-transform:uppercase;line-height:1.15}
.tk-slogan{text-align:center;font-family:Arial,Helvetica,sans-serif;font-style:italic;font-size:10.5px;margin-top:2px}
.tk-sub{text-align:center;font-size:9.5px;margin-top:2px}
.tk-rule{border:none;border-top:1px dashed #000;margin:8px 0}
.tk-rule.double{border-top:4px double #000;margin:9px 0}
.tk-rule.solid{border-top:2px solid #000}
.tk-doc{text-align:center;font-family:Arial,Helvetica,sans-serif;font-weight:900;letter-spacing:.22em;font-size:12px;border:2px solid #000;border-radius:3px;padding:4px 0}
.tk-folio{text-align:center;font-family:Arial,Helvetica,sans-serif;font-weight:900;font-size:21px;letter-spacing:.06em;margin-top:6px}
.tk-row{display:flex;justify-content:space-between;gap:8px;font-variant-numeric:tabular-nums}
.tk-meta{font-size:10.5px}
.tk-item{margin:5px 0}
.tk-item .d{font-weight:700}
.tk-item .s{font-size:10.5px;padding-left:2px}
.tk-total{font-family:Arial,Helvetica,sans-serif;font-size:17px;font-weight:900;border-top:2px solid #000;border-bottom:2px solid #000;padding:4px 0;margin:6px 0}
.tk-stamp{text-align:center;font-family:Arial,Helvetica,sans-serif;border:4px double #000;font-weight:900;border-radius:4px;padding:5px;margin-top:9px;letter-spacing:.5em;font-size:14px;transform:rotate(-2deg)}
.tk-thanks{text-align:center;font-family:Arial,Helvetica,sans-serif;margin-top:10px;font-weight:900;font-size:13px;letter-spacing:.04em}
.tk-dots{text-align:center;letter-spacing:.5em;font-size:11px;margin-top:6px}
.tk-brand-foot{text-align:center;font-family:Arial,Helvetica,sans-serif;font-size:9.5px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;margin-top:4px}
.tk-foot{text-align:center;font-size:9px;margin-top:6px;word-break:break-word}
.tk-cut{text-align:center;font-size:9px;margin-top:8px;letter-spacing:.1em}
@media print{
 @page saletk{size:80mm auto;margin:0}
 .tk-receipt{page:saletk;width:72mm}
}
`,
};

function formatClock() {
	const now = new Date();
	return `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
}

function ticketItems(sale: Sale) {
	return sale.concepts
		.map(
			(concept) =>
				`<div class="tk-item"><div class="tk-row"><span class="d">${escapeHtml(concept.description)}</span><span class="d">${formatAmount(concept.quantity * concept.unitPrice)}</span></div><div class="s">${concept.quantity} × ${formatAmount(concept.unitPrice)}</div></div>`,
		)
		.join("");
}

export function printSaleTicket(sale: Sale) {
	const brand = readDocumentBrand();
	const balance = getSaleBalance(sale);
	const credit = getSaleCredit(sale);
	const clock = formatClock();
	const contact = formatDocumentContact(brand);
	const lastPayment = (sale.payments ?? []).filter((payment) => payment.method).slice(-1)[0];

	return printDocument(
		`<div class="tk-receipt">
<img class="tk-logo" src="${DOCUMENT_LOGO_URL}" alt="${escapeHtml(brand.businessName)}">
<div class="tk-biz">${escapeHtml(brand.businessName)}</div>
${brand.slogan ? `<div class="tk-slogan">${escapeHtml(brand.slogan)}</div>` : ""}
${contact ? `<div class="tk-sub">${contact}</div>` : ""}
<hr class="tk-rule double">
<div class="tk-doc">TICKET DE VENTA</div>
<div class="tk-folio">${escapeHtml(sale.folio)}</div>
<div class="tk-meta" style="margin-top:6px">
<div class="tk-row"><span>Fecha:</span><span>${escapeHtml(formatSaleShortDate(sale.date))} ${clock}</span></div>
<div class="tk-row"><span>Cliente:</span><span>${escapeHtml(sale.client)}</span></div>
${sale.quotationFolio ? `<div class="tk-row"><span>Cotización:</span><span>${escapeHtml(sale.quotationFolio)}</span></div>` : ""}
</div>
<hr class="tk-rule">
${ticketItems(sale)}
<hr class="tk-rule">
<div class="tk-row"><span>Subtotal</span><span>${formatAmount(sale.total)}</span></div>
${credit > 0.004 ? `<div class="tk-row"><span>Nota de crédito</span><span>-${formatAmount(credit)}</span></div>` : ""}
<div class="tk-row tk-total"><span>TOTAL</span><span>${formatAmount(sale.total - credit)}</span></div>
${sale.paid > 0.004 || credit > 0.004 || balance > 0.004 ? `<div class="tk-row"><span>Pagado</span><span>${formatAmount(sale.paid)}</span></div><div class="tk-row"><span>Saldo pendiente</span><span>${formatAmount(balance)}</span></div>` : ""}
${lastPayment?.method ? `<div class="tk-meta" style="margin-top:4px">Forma de pago: ${escapeHtml(lastPayment.method)}</div>` : ""}
${balance <= 0.004 ? '<div class="tk-stamp">PAGADO</div>' : ""}
<div class="tk-dots">· · · · · · ·</div>
<div class="tk-thanks">¡GRACIAS POR SU COMPRA!</div>
<div class="tk-brand-foot">${escapeHtml(brand.businessName)}</div>
<div class="tk-foot">${escapeHtml(sale.folio)} · ${escapeHtml(formatSaleShortDate(sale.date))} ${clock}<br>Conserve su ticket. Documento no fiscal (no es un CFDI).</div>
<div class="tk-cut">- - - - - - ✂ - - - - - -</div>
</div>`,
		{ styles: [TICKET_STYLE], title: `Ticket ${sale.folio} - ${brand.businessName}` },
	);
}
