import { formatAmount } from "@/core/lib/format-amount";
import { DOCUMENT_LOGO_URL } from "@/shared/print/document-logo";
import { escapeHtml } from "@/shared/print/escape-html";
import { formatDocumentContact } from "@/shared/print/format-document-contact";
import { printDocument } from "@/shared/print/print-document";
import { readDocumentBrand } from "@/shared/print/read-document-brand";
import { renderDocumentFooter } from "@/shared/print/render-document-footer";
import { renderDocumentHeader } from "@/shared/print/render-document-header";
import { wrapDocument } from "@/shared/print/wrap-document";
import type { Sale } from "../../domain/models/sale";
import { getSaleBalance, getSaleCredit } from "../../domain/sale-status-rules";
import { formatSaleLongDate, formatSaleShortDate } from "../format-sale-date";

/** Solo el ticket de 80 mm tiene estilos propios; el resto usa los del membrete común. */
const TICKET_STYLE = {
	id: "sale-ticket-styles",
	css: `.tk-receipt{width:74mm;margin:0 auto;color:#111;background:#fff;font-family:Arial,sans-serif;font-size:11.5px;line-height:1.45;padding:4px 2px}
.tk-logo{width:52px;height:52px;object-fit:contain;display:block;margin:0 auto 4px}
.tk-biz{text-align:center;font-weight:800;font-size:16px;letter-spacing:.4px}
.tk-sub{text-align:center;font-size:9.5px;color:#444;margin-top:1px}
.tk-hr{border:none;border-top:1px dashed #9a9a9a;margin:7px 0}
.tk-doc{text-align:center;font-weight:800;letter-spacing:1px;font-size:12px}
.tk-row{display:flex;justify-content:space-between;gap:8px;font-variant-numeric:tabular-nums}
.tk-meta{font-size:10.5px;color:#333}
.tk-item{margin:4px 0}
.tk-item .d{font-weight:600}
.tk-item .s{color:#555;font-size:10.5px}
.tk-total{font-size:15px;font-weight:800}
.tk-stamp{text-align:center;border:2px solid #0e6a4c;color:#0e6a4c;font-weight:800;border-radius:6px;padding:4px;margin-top:8px;letter-spacing:1px}
.tk-thanks{text-align:center;margin-top:9px;font-weight:700}
.tk-foot{text-align:center;font-size:9px;color:#777;margin-top:8px;word-break:break-word}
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

function todayISO() {
	const now = new Date();
	return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

function conceptRows(sale: Sale) {
	return sale.concepts
		.map(
			(concept) =>
				`<tr><td class="desc">${escapeHtml(concept.description)}</td><td>${escapeHtml(concept.type)}</td><td class="n">${concept.quantity}</td><td class="n">${formatAmount(concept.unitPrice)}</td><td class="n">${formatAmount(concept.quantity * concept.unitPrice)}</td></tr>`,
		)
		.join("");
}

function amortizationRows(sale: Sale) {
	const events = [
		{
			date: sale.date,
			movement: `Orden de venta ${sale.folio}`,
			charge: sale.total,
			payment: 0,
			note: "",
		},
		...(sale.payments ?? [])
			.slice()
			.sort((left, right) => left.date.localeCompare(right.date))
			.map((payment) => ({
				date: payment.date,
				movement: `Abono${payment.method ? ` · ${payment.method}` : ""}`,
				charge: 0,
				payment: payment.amount,
				note: [payment.reference, payment.note].filter(Boolean).join(" · "),
			})),
		...(sale.creditNotes ?? [])
			.slice()
			.sort((left, right) => left.date.localeCompare(right.date))
			.map((creditNote) => ({
				date: creditNote.date,
				movement: `Nota de crédito · ${creditNote.reason}`,
				charge: 0,
				payment: creditNote.amount,
				note: creditNote.note ?? "",
			})),
	];

	let running = 0;
	const rows = events
		.map((event) => {
			running += event.charge - event.payment;
			return `<tr><td>${escapeHtml(formatSaleShortDate(event.date))}</td><td class="desc">${escapeHtml(event.movement)}${event.note ? `<span class="sub">${escapeHtml(event.note)}</span>` : ""}</td><td class="n">${event.charge ? formatAmount(event.charge) : "—"}</td><td class="n">${event.payment ? formatAmount(event.payment) : "—"}</td><td class="n desc">${formatAmount(running)}</td></tr>`;
		})
		.join("");

	return { rows, count: events.length - 1 };
}

export function printAccountStatement(sale: Sale) {
	const brand = readDocumentBrand();
	const balance = getSaleBalance(sale);
	const credit = getSaleCredit(sale);
	const { rows, count } = amortizationRows(sale);
	const generatedOn = formatSaleLongDate(todayISO());
	const status =
		balance <= 0.004 ? "Pagada" : sale.paid > 0 || credit > 0 ? "Parcial" : "Pendiente";

	return printDocument(
		wrapDocument(`${renderDocumentHeader({ brand, kicker: "Cuentas por cobrar", title: "Estado de cuenta", code: sale.folio, subtitle: generatedOn })}
<div class="pd-info"><div class="pd-box"><h4>Cliente</h4><p class="name">${escapeHtml(sale.client)}</p>${sale.project ? `<p>Proyecto: ${escapeHtml(sale.project)}</p>` : ""}</div><div class="pd-box"><h4>Orden de venta</h4><p>Folio: <b>${escapeHtml(sale.folio)}</b></p>${sale.quotationFolio ? `<p>Cotización origen: ${escapeHtml(sale.quotationFolio)}</p>` : ""}<p>Fecha: ${escapeHtml(formatSaleShortDate(sale.date))}</p><p>Estado: <b>${status}</b></p></div></div>
<div class="pd-label">Detalle de la compra — productos y servicios</div>
<table class="pd-table"><thead><tr><th>Descripción</th><th>Tipo</th><th class="n">Cant.</th><th class="n">P. Unit.</th><th class="n">Importe</th></tr></thead><tbody>${conceptRows(sale)}</tbody><tfoot><tr><td colspan="4">Total de la venta</td><td class="n">${formatAmount(sale.total)}</td></tr></tfoot></table>
<div class="pd-label">Tabla de amortización — movimientos y fechas de pago</div>
<table class="pd-table"><thead><tr><th>Fecha</th><th>Movimiento</th><th class="n">Cargo</th><th class="n">Abono</th><th class="n">Saldo</th></tr></thead><tbody>${rows}</tbody></table>
<div class="pd-totals"><div class="pd-totbox"><div class="row"><span>Total de la venta</span><span>${formatAmount(sale.total)}</span></div><div class="row"><span>Abonado</span><span>${formatAmount(sale.paid)}</span></div>${credit > 0 ? `<div class="row"><span>Notas de crédito</span><span>${formatAmount(credit)}</span></div>` : ""}<div class="row grand"><span>Saldo pendiente</span><span>${formatAmount(balance)}</span></div></div></div>
<div class="pd-legal">${count} pago(s)/ajuste(s) registrado(s). El saldo muestra cómo se amortiza la deuda tras cada movimiento. Precios en ${escapeHtml(brand.currency)}.${balance <= 0.004 ? " Cuenta liquidada." : ""}</div>
<div class="pd-spacer"></div>
${renderDocumentFooter({ brand, label: `Estado de cuenta ${sale.folio}`, generatedOn })}`),
		{ title: `Estado de cuenta ${sale.folio} - ${brand.businessName}` },
	);
}

export function printSaleTicket(sale: Sale) {
	const meta = readDocumentBrand();
	const balance = getSaleBalance(sale);
	const credit = getSaleCredit(sale);
	const clock = formatClock();
	const lastAb = (sale.payments ?? []).filter((payment) => payment.method).slice(-1)[0];
	const items = sale.concepts
		.map(
			(concept) =>
				`<div class="tk-item"><div class="tk-row"><span class="d">${escapeHtml(concept.description)}</span><span class="d">${formatAmount(concept.quantity * concept.unitPrice)}</span></div><div class="s">${concept.quantity} × ${formatAmount(concept.unitPrice)}</div></div>`,
		)
		.join("");

	return printDocument(
		`<div class="tk-receipt">
<img class="tk-logo" src="${DOCUMENT_LOGO_URL}" alt="${escapeHtml(meta.businessName)}">
<div class="tk-biz">${escapeHtml(meta.businessName)}</div>
${meta.slogan ? `<div class="tk-sub">${escapeHtml(meta.slogan)}</div>` : ""}
${formatDocumentContact(meta) ? `<div class="tk-sub">${formatDocumentContact(meta)}</div>` : ""}
<hr class="tk-hr"><div class="tk-doc">TICKET DE VENTA</div>
<div class="tk-meta" style="margin-top:4px">
<div class="tk-row"><span>Folio:</span><span>${escapeHtml(sale.folio)}</span></div>
${sale.quotationFolio ? `<div class="tk-row"><span>Cotización:</span><span>${escapeHtml(sale.quotationFolio)}</span></div>` : ""}
<div class="tk-row"><span>Fecha:</span><span>${escapeHtml(formatSaleShortDate(sale.date))} ${clock}</span></div>
<div class="tk-row"><span>Cliente:</span><span>${escapeHtml(sale.client)}</span></div>
</div><hr class="tk-hr">${items}<hr class="tk-hr">
<div class="tk-row"><span>Subtotal</span><span>${formatAmount(sale.total)}</span></div>
${credit > 0.004 ? `<div class="tk-row"><span>Nota de crédito</span><span>-${formatAmount(credit)}</span></div>` : ""}
<div class="tk-row tk-total" style="margin-top:3px"><span>TOTAL</span><span>${formatAmount(sale.total - credit)}</span></div>
${sale.paid > 0.004 || credit > 0.004 || balance > 0.004 ? `<hr class="tk-hr"><div class="tk-row"><span>Pagado</span><span>${formatAmount(sale.paid)}</span></div><div class="tk-row"><span>Saldo pendiente</span><span>${formatAmount(balance)}</span></div>` : ""}
${lastAb?.method ? `<div class="tk-meta" style="margin-top:4px">Forma de pago: ${escapeHtml(lastAb.method)}</div>` : ""}
${balance <= 0.004 ? '<div class="tk-stamp">P A G A D O</div>' : ""}
<div class="tk-thanks">¡Gracias por su compra!</div>
<div class="tk-foot">${escapeHtml(sale.folio)} · ${escapeHtml(formatSaleShortDate(sale.date))} ${clock}<br>Conserve su ticket. Documento no fiscal (no es un CFDI).</div>
</div>`,
		{ styles: [TICKET_STYLE], title: `Ticket ${sale.folio} - ${meta.businessName}` },
	);
}

export function printQuotation(sale: Sale) {
	if (!sale.quotationFolio) return;
	const brand = readDocumentBrand();
	const balance = getSaleBalance(sale);
	const credit = getSaleCredit(sale);
	const generatedOn = formatSaleLongDate(todayISO());

	return printDocument(
		wrapDocument(`${renderDocumentHeader({ brand, kicker: "Cotización", title: `Cotización ${sale.quotationFolio}`, code: sale.folio, subtitle: formatSaleLongDate(sale.date) })}
<div class="pd-info"><div class="pd-box"><h4>Cliente</h4><p class="name">${escapeHtml(sale.client)}</p>${sale.project ? `<p>Proyecto: ${escapeHtml(sale.project)}</p>` : ""}</div><div class="pd-box"><h4>Datos del documento</h4><p>Cotización: <b>${escapeHtml(sale.quotationFolio)}</b></p><p>Folio de venta: ${escapeHtml(sale.folio)}</p><p>Fecha: ${escapeHtml(formatSaleShortDate(sale.date))}</p></div></div>
<table class="pd-table"><thead><tr><th>Descripción</th><th>Tipo</th><th class="n">Cant.</th><th class="n">P. Unit.</th><th class="n">Importe</th></tr></thead><tbody>${conceptRows(sale)}</tbody></table>
<div class="pd-totals"><div class="pd-totbox"><div class="row"><span>Total</span><span>${formatAmount(sale.total)}</span></div>${sale.paid > 0 ? `<div class="row"><span>Abonado</span><span>${formatAmount(sale.paid)}</span></div>` : ""}${credit > 0 ? `<div class="row"><span>Notas de crédito</span><span>${formatAmount(credit)}</span></div>` : ""}<div class="row grand"><span>Saldo pendiente</span><span>${formatAmount(balance)}</span></div></div></div>
${sale.notes ? `<div class="pd-notes"><b>Notas:</b> ${escapeHtml(sale.notes)}</div>` : ""}
<div class="pd-legal">Precios en ${escapeHtml(brand.currency)}.</div>
<div class="pd-spacer"></div>
${renderDocumentFooter({ brand, label: `Cotización ${sale.quotationFolio}`, generatedOn })}`),
		{ title: `Cotización ${sale.quotationFolio} - ${brand.businessName}` },
	);
}
