import { formatAmount } from "@/core/lib/format-amount";
import type { Sale } from "../../domain/models/sale";
import { getSaleBalance, getSaleCredit } from "../../domain/sale-status-rules";
import { formatSaleLongDate, formatSaleShortDate } from "../format-sale-date";

interface DocumentMeta {
	businessName: string;
	slogan: string;
	phone: string;
	rfc: string;
	address: string;
	currency: string;
}

const PRINT_STYLE_ID = "sale-print-styles";
const PRINT_ROOT_ID = "sale-print-root";
const LOGO = "/assets/logo.png";

const defaultMeta: DocumentMeta = {
	businessName: "Alsa Medic",
	slogan: "Soluciones médicas confiables",
	phone: "",
	rfc: "",
	address: "",
	currency: "MXN",
};

const PRINT_STYLES = `
#${PRINT_ROOT_ID}{display:none}
.qdoc{color:#1b2233;background:#fff;font-family:Arial,sans-serif;display:flex;flex-direction:column;min-height:230mm;padding:15mm 14mm 12mm}
.qdoc-head{display:flex;justify-content:space-between;align-items:flex-start;gap:24px;border-bottom:4px solid #2a78d6;padding-bottom:14px;margin-bottom:18px}
.qdoc-brand{display:flex;align-items:center;gap:16px}
.qdoc-logo{width:78px;height:78px;object-fit:contain;display:block}
.qdoc-brand b{font-size:27px;font-weight:800;display:block;letter-spacing:.3px;line-height:1.1}
.qdoc-brand span{font-size:12px;color:#5a6473;text-transform:uppercase;letter-spacing:.09em}
.qdoc-brand .biz-contact{font-size:11.5px;color:#6b7385;margin-top:5px}
.qdoc-title{text-align:right;white-space:nowrap}
.qdoc-title h1{font-size:32px;color:#2a78d6;margin:0;letter-spacing:1px;font-weight:800}
.qdoc-title .folio{font-size:17px;font-weight:800;color:#1b2233;margin-top:4px}
.qdoc-title small{display:block;color:#6b7385;font-size:13px;margin-top:3px}
.qdoc-info{display:flex;gap:20px;margin-bottom:16px}
.qdoc-box{flex:1;background:#f4f8fd;border:1px solid #dbe8f6;border-radius:12px;padding:13px 18px}
.qdoc-box h4{margin:0 0 9px;font-size:12px;letter-spacing:.09em;text-transform:uppercase;color:#2a78d6;font-weight:700}
.qdoc-box p{margin:4px 0;font-size:14.5px}
.qdoc-box .name{font-size:19px;font-weight:700}
.qdoc-label{font-size:12px;text-transform:uppercase;letter-spacing:.06em;color:#2a78d6;font-weight:700;margin-bottom:8px}
.qtable{width:100%;border-collapse:collapse;font-size:14.5px}
.qtable thead th{background:#2a78d6;color:#fff;text-align:left;padding:11px 16px;font-size:12px;letter-spacing:.05em;text-transform:uppercase;font-weight:700}
.qtable thead th.n{text-align:right}
.qtable tbody td{padding:10px 16px;border-bottom:1px solid #e6ebf2;font-size:14.5px}
.qtable tbody tr:nth-child(even){background:#f6fafd}
.qtable td.n{text-align:right;font-variant-numeric:tabular-nums}
.qtable td.desc{font-weight:600}
.qdoc-total-row{font-weight:700;background:#eef4fb}
.qdoc-totals{display:flex;justify-content:flex-end;margin-top:20px}
.qdoc-totbox{width:320px;max-width:60%}
.qdoc-totbox .row{display:flex;justify-content:space-between;padding:8px 6px;font-size:15px}
.qdoc-totbox .row.grand{border-top:3px solid #2a78d6;margin-top:6px;padding-top:13px;font-size:22px;font-weight:800;color:#1b2233}
.qdoc-legal{font-size:12px;color:#6b7385;margin-top:18px}
.qdoc-spacer{flex:1 1 auto;min-height:16px}
.qdoc-foot{margin-top:16px;border-top:1px solid #e3e3e3;padding-top:13px;display:flex;justify-content:space-between;font-size:11.5px;color:#8a8f9c}
.stmt{color:#1b2233;background:#fff;font-family:Arial,sans-serif;font-size:12.5px;line-height:1.5;padding:15mm 14mm 12mm}
.stmt-head{display:flex;justify-content:space-between;align-items:flex-start;gap:20px;border-bottom:3px solid #6B3FA0;padding-bottom:14px;margin-bottom:18px}
.stmt-brand{display:flex;align-items:center;gap:12px}
.stmt-logo{width:54px;height:54px;border-radius:11px;object-fit:contain;display:block}
.stmt-brand b{font-size:17px;display:block;color:#1b2233}
.stmt-brand span{font-size:10.5px;color:#6b7385;letter-spacing:.08em;text-transform:uppercase}
.stmt-doc{text-align:right}
.stmt-doc h2{font-size:20px;color:#6B3FA0;margin:0;letter-spacing:.01em}
.stmt-doc small{color:#6b7385;font-size:11.5px}
.stmt-meta{display:flex;justify-content:space-between;gap:20px;margin-bottom:14px;flex-wrap:wrap}
.stmt-box{background:#f7f5fb;border:1px solid #ece6f6;border-radius:10px;padding:11px 14px;min-width:210px}
.stmt-box h4{font-size:10px;text-transform:uppercase;letter-spacing:.06em;color:#8a80a3;margin:0 0 6px}
.stmt-box p{margin:2px 0;font-size:12px}
.stmt-box .name{font-weight:700;font-size:14px}
.stmt table{width:100%;border-collapse:collapse;margin-top:6px}
.stmt thead th{background:#f3eefb;color:#5a4a72;text-align:left;padding:8px 9px;font-size:10px;text-transform:uppercase;letter-spacing:.03em;border-bottom:2px solid #e4dcf2}
.stmt thead th.n{text-align:right}
.stmt tbody td{padding:8px 9px;border-bottom:1px solid #eee;font-size:12px}
.stmt td.n{text-align:right;font-variant-numeric:tabular-nums}
.stmt td.desc{font-weight:600}
.stmt tfoot td{padding:9px;font-weight:700;border-top:2px solid #6B3FA0;background:#faf8fd}
.stmt-total{text-align:right;margin-left:auto}
.stmt-total .lbl{font-size:10.5px;color:#6b7385;text-transform:uppercase;letter-spacing:.05em}
.stmt-total .amt{font-size:26px;font-weight:800;color:#b3261e;line-height:1.1}
.stmt-notes{margin-top:14px;font-size:12px;color:#555}
.stmt-foot{margin-top:20px;padding-top:12px;border-top:1px solid #e5e5e5;font-size:10.5px;color:#8a8f9c;display:flex;justify-content:space-between}
.tk-receipt{width:74mm;margin:0 auto;color:#111;background:#fff;font-family:Arial,sans-serif;font-size:11.5px;line-height:1.45;padding:4px 2px}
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
 @page{margin:0}
 @page saletk{size:80mm auto;margin:0}
 body.sale-printing astro-island,body.sale-printing astro-dev-toolbar{display:none!important}
 body.sale-printing #${PRINT_ROOT_ID}{display:block!important}
 .tk-receipt{page:saletk;width:72mm}
}
`;

function escapeHtml(value: unknown) {
	return String(value ?? "")
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;")
		.replaceAll('"', "&quot;")
		.replaceAll("'", "&#39;");
}

function getMeta(): DocumentMeta {
	if (typeof localStorage === "undefined") return defaultMeta;

	try {
		const stored = localStorage.getItem("alsa-medic-settings");
		if (!stored) return defaultMeta;
		const parsed = JSON.parse(stored) as Partial<DocumentMeta>;
		return {
			businessName: parsed.businessName || defaultMeta.businessName,
			slogan: parsed.slogan || defaultMeta.slogan,
			phone: parsed.phone ?? "",
			rfc: parsed.rfc ?? "",
			address: parsed.address ?? "",
			currency: parsed.currency || defaultMeta.currency,
		};
	} catch {
		return defaultMeta;
	}
}

function formatClock() {
	const now = new Date();
	return `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
}

function todayISO() {
	const now = new Date();
	return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

function contactLine(meta: DocumentMeta) {
	return [meta.phone, meta.rfc ? `RFC: ${meta.rfc}` : "", meta.address]
		.filter(Boolean)
		.map(escapeHtml)
		.join(" · ");
}

function ensurePrintStyles() {
	if (document.getElementById(PRINT_STYLE_ID)) return;
	const style = document.createElement("style");
	style.id = PRINT_STYLE_ID;
	style.textContent = PRINT_STYLES;
	document.head.appendChild(style);
}

function getPrintRoot() {
	const existing = document.getElementById(PRINT_ROOT_ID);
	if (existing) return existing;
	const root = document.createElement("div");
	root.id = PRINT_ROOT_ID;
	document.body.appendChild(root);
	return root;
}

function printDocument(html: string) {
	if (typeof window === "undefined") return;
	ensurePrintStyles();
	const root = getPrintRoot();
	root.innerHTML = html;
	document.body.classList.add("sale-printing");

	let cleaned = false;
	const done = () => {
		if (cleaned) return;
		cleaned = true;
		document.body.classList.remove("sale-printing");
		root.innerHTML = "";
		window.removeEventListener("afterprint", done);
	};

	window.addEventListener("afterprint", done);
	window.setTimeout(() => {
		try {
			window.print();
		} catch {
			done();
		}
	}, 90);
	window.setTimeout(done, 120000);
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
			return `<tr><td>${escapeHtml(formatSaleShortDate(event.date))}</td><td class="desc">${escapeHtml(event.movement)}${event.note ? `<br><span style="color:#6b7385">${escapeHtml(event.note)}</span>` : ""}</td><td class="n">${event.charge ? formatAmount(event.charge) : "—"}</td><td class="n">${event.payment ? formatAmount(event.payment) : "—"}</td><td class="n" style="font-weight:700">${formatAmount(running)}</td></tr>`;
		})
		.join("");

	return { rows, count: events.length - 1 };
}

function qdocHead(title: string, folio: string, sub: string, meta: DocumentMeta) {
	return `<div class="qdoc-head"><div class="qdoc-brand"><img class="qdoc-logo" src="${LOGO}" alt="${escapeHtml(meta.businessName)}"><div><b>${escapeHtml(meta.businessName)}</b><span>${escapeHtml(meta.slogan)}</span>${contactLine(meta) ? `<div class="biz-contact">${contactLine(meta)}</div>` : ""}</div></div><div class="qdoc-title"><h1>${escapeHtml(title)}</h1><div class="folio">${escapeHtml(folio)}</div><small>${escapeHtml(sub)}</small></div></div>`;
}

function stmtHead(title: string, sub: string, meta: DocumentMeta) {
	return `<div class="stmt-head"><div class="stmt-brand"><img class="stmt-logo" src="${LOGO}" alt="${escapeHtml(meta.businessName)}"><div><b>${escapeHtml(meta.businessName)}</b><span>${escapeHtml(meta.slogan)}</span></div></div><div class="stmt-doc"><h2>${escapeHtml(title)}</h2><small>${escapeHtml(sub)}</small></div></div>`;
}

export function printAccountStatement(sale: Sale) {
	const meta = getMeta();
	const balance = getSaleBalance(sale);
	const credit = getSaleCredit(sale);
	const { rows, count } = amortizationRows(sale);
	const status =
		balance <= 0.004 ? "Pagada" : sale.paid > 0 || credit > 0 ? "Parcial" : "Pendiente";

	printDocument(`<div class="qdoc">
${qdocHead("ESTADO DE CUENTA", sale.folio, formatSaleLongDate(todayISO()), meta)}
<div class="qdoc-info"><div class="qdoc-box"><h4>Cliente</h4><p class="name">${escapeHtml(sale.client)}</p>${sale.project ? `<p>Proyecto: ${escapeHtml(sale.project)}</p>` : ""}</div><div class="qdoc-box"><h4>Orden de venta</h4><p>Folio: <b>${escapeHtml(sale.folio)}</b></p>${sale.quotationFolio ? `<p>Cotización origen: ${escapeHtml(sale.quotationFolio)}</p>` : ""}<p>Fecha: ${escapeHtml(formatSaleShortDate(sale.date))}</p><p>Estado: ${status}</p></div></div>
<div class="qdoc-label">Detalle de la compra — productos y servicios</div>
<table class="qtable"><thead><tr><th>Descripción</th><th>Tipo</th><th class="n">Cant.</th><th class="n">P. Unit.</th><th class="n">Importe</th></tr></thead><tbody>${conceptRows(sale)}<tr class="qdoc-total-row"><td class="n" colspan="4">Total de la venta</td><td class="n">${formatAmount(sale.total)}</td></tr></tbody></table>
<div style="height:14px"></div>
<div class="qdoc-label">Tabla de amortización — movimientos y fechas de pago</div>
<table class="qtable"><thead><tr><th>Fecha</th><th>Movimiento</th><th class="n">Cargo</th><th class="n">Abono</th><th class="n">Saldo</th></tr></thead><tbody>${rows}</tbody></table>
<div class="qdoc-totals"><div class="qdoc-totbox"><div class="row"><span>Total de la venta</span><span>${formatAmount(sale.total)}</span></div><div class="row"><span>Abonado</span><span>${formatAmount(sale.paid)}</span></div>${credit > 0 ? `<div class="row"><span>Notas de crédito</span><span>${formatAmount(credit)}</span></div>` : ""}<div class="row grand"><span>Saldo pendiente</span><span>${formatAmount(balance)}</span></div></div></div>
<div class="qdoc-legal">${count} pago(s)/ajuste(s) registrado(s). El saldo muestra cómo se amortiza la deuda tras cada movimiento. Precios en ${escapeHtml(meta.currency)}.${balance <= 0.004 ? " Cuenta liquidada." : ""}</div>
<div class="qdoc-spacer"></div>
<div class="qdoc-foot"><span>${escapeHtml(meta.businessName)} · Estado de cuenta ${escapeHtml(sale.folio)}</span><span>Generado el ${escapeHtml(formatSaleShortDate(todayISO()))}</span></div>
</div>`,
	);
}

export function printSaleTicket(sale: Sale) {
	const meta = getMeta();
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

	printDocument(`<div class="tk-receipt">
<img class="tk-logo" src="${LOGO}" alt="${escapeHtml(meta.businessName)}">
<div class="tk-biz">${escapeHtml(meta.businessName)}</div>
${meta.slogan ? `<div class="tk-sub">${escapeHtml(meta.slogan)}</div>` : ""}
${contactLine(meta) ? `<div class="tk-sub">${contactLine(meta)}</div>` : ""}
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
	);
}

export function printQuotation(sale: Sale) {
	if (!sale.quotationFolio) return;
	const meta = getMeta();
	const balance = getSaleBalance(sale);
	const credit = getSaleCredit(sale);

	printDocument(`<div class="stmt">
${stmtHead(`Cotización ${sale.quotationFolio}`, `${sale.folio} · ${formatSaleLongDate(sale.date)}`, meta)}
<div class="stmt-meta"><div class="stmt-box"><h4>Cliente</h4><p class="name">${escapeHtml(sale.client)}</p>${sale.project ? `<p>Proyecto: ${escapeHtml(sale.project)}</p>` : ""}</div><div class="stmt-box"><h4>Datos del documento</h4><p>Cotización: <b>${escapeHtml(sale.quotationFolio)}</b></p><p>Folio de venta: ${escapeHtml(sale.folio)}</p><p>Fecha: ${escapeHtml(formatSaleShortDate(sale.date))}</p></div></div>
<table><thead><tr><th>Descripción</th><th>Tipo</th><th class="n">Cant.</th><th class="n">P. Unit.</th><th class="n">Importe</th></tr></thead><tbody>${conceptRows(sale)}</tbody><tfoot><tr><td class="n" colspan="4">Total</td><td class="n">${formatAmount(sale.total)}</td></tr>${sale.paid > 0 ? `<tr><td class="n" colspan="4">Abonado</td><td class="n">${formatAmount(sale.paid)}</td></tr>` : ""}${credit > 0 ? `<tr><td class="n" colspan="4">Notas de crédito</td><td class="n">${formatAmount(credit)}</td></tr>` : ""}<tr><td class="n" colspan="4">Saldo pendiente</td><td class="n">${formatAmount(balance)}</td></tr></tfoot></table>
${sale.notes ? `<div class="stmt-notes"><b>Notas:</b> ${escapeHtml(sale.notes)}</div>` : ""}
<div class="stmt-foot"><span>${escapeHtml(meta.businessName)}</span><span>Cotización ${escapeHtml(sale.quotationFolio)}</span></div>
</div>`,
	);
}
