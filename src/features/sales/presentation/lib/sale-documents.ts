import { formatAmount } from "@/core/lib/format-amount";
import { escapeHtml } from "@/shared/print/escape-html";
import { printDocument } from "@/shared/print/print-document";
import { readDocumentBrand } from "@/shared/print/read-document-brand";
import { renderDocumentFooter } from "@/shared/print/render-document-footer";
import { renderDocumentHeader } from "@/shared/print/render-document-header";
import { wrapDocument } from "@/shared/print/wrap-document";
import type { Sale } from "../../domain/models/sale";
import { getSaleBalance, getSaleCredit } from "../../domain/sale-status-rules";
import { formatSaleLongDate, formatSaleShortDate } from "../format-sale-date";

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
