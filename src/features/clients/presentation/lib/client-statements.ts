import { formatAmount } from "../../../../core/lib/format-amount";
import type { ClientsSummary } from "../../domain/models/clients-summary";
import type { ClientRow } from "../models/client-row";

const PRINT_STYLE_ID = "client-print-styles";
const PRINT_ROOT_ID = "client-print-root";

const PRINT_STYLES = `
#${PRINT_ROOT_ID}{display:none}
.client-doc{background:#fff;color:#1b2233;font-family:Arial,sans-serif;padding:15mm 14mm 12mm;min-height:250mm}
.client-doc-head{display:flex;justify-content:space-between;align-items:flex-start;gap:20px;border-bottom:3px solid #2a78d6;padding-bottom:14px;margin-bottom:18px}
.client-doc-head h1{margin:0;font-size:22px;color:#2a78d6}
.client-doc-head p{margin:3px 0;font-size:11px;color:#6b7385}
.client-doc-head .right{text-align:right}
.client-doc-summary{display:flex;gap:10px;margin-bottom:16px}
.client-doc-summary div{flex:1;background:#f4f8fd;border:1px solid #dbe8f6;border-radius:10px;padding:10px 12px}
.client-doc-summary span{display:block;font-size:10px;text-transform:uppercase;letter-spacing:.05em;color:#5a6473}
.client-doc-summary b{display:block;margin-top:4px;font-size:17px}
.client-doc table{width:100%;border-collapse:collapse;font-size:12px}
.client-doc thead th{background:#2a78d6;color:#fff;text-align:left;padding:8px 9px;font-size:10px;text-transform:uppercase;letter-spacing:.04em}
.client-doc thead th.n{text-align:right}
.client-doc tbody td{padding:8px 9px;border-bottom:1px solid #e6ebf2}
.client-doc td.n{text-align:right;font-variant-numeric:tabular-nums}
.client-doc td.name{font-weight:700}
.client-doc td.debt{font-weight:700;color:#b3261e}
.client-doc tfoot td{padding:9px;font-weight:700;border-top:2px solid #2a78d6;background:#f6fafd}
.client-doc-foot{margin-top:18px;padding-top:10px;border-top:1px solid #e5e5e5;display:flex;justify-content:space-between;font-size:10px;color:#8a8f9c}
@media print{
 @page{size:letter;margin:0}
 body.client-printing > *:not(#${PRINT_ROOT_ID}){display:none!important}
 body.client-printing #${PRINT_ROOT_ID}{display:block!important}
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

function todayLabel() {
	return new Intl.DateTimeFormat("es-MX", {
		day: "2-digit",
		month: "long",
		year: "numeric",
	}).format(new Date());
}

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
				`<tr><td class="name">${escapeHtml(row.client.name)}</td><td>${contactLine(row) || "—"}</td><td class="n">${row.saleCount}</td><td class="n">${formatAmount(row.billed)}</td><td class="n ${row.balance > 0 ? "debt" : ""}">${formatAmount(row.balance)}</td></tr>`,
		)
		.join("");
}

function ensurePrintStyles() {
	if (document.getElementById(PRINT_STYLE_ID)) return;
	const style = document.createElement("style");
	style.id = PRINT_STYLE_ID;
	style.textContent = PRINT_STYLES;
	document.head.appendChild(style);
}

function printDocument(html: string) {
	if (typeof window === "undefined") return;
	ensurePrintStyles();

	const root =
		document.getElementById(PRINT_ROOT_ID) ?? document.createElement("div");
	root.id = PRINT_ROOT_ID;
	if (!root.parentElement) document.body.appendChild(root);
	root.innerHTML = html;
	document.body.classList.add("client-printing");

	let cleaned = false;
	const done = () => {
		if (cleaned) return;
		cleaned = true;
		document.body.classList.remove("client-printing");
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

export function printClientStatements(rows: ClientRow[], summary: ClientsSummary) {
	printDocument(`<div class="client-doc">
<div class="client-doc-head"><div><h1>Alsa Medic</h1><p>Estados de cuenta de clientes</p><p>Cuentas por cobrar</p></div><div class="right"><p><b>Generado</b></p><p>${escapeHtml(todayLabel())}</p></div></div>
<div class="client-doc-summary"><div><span>Clientes registrados</span><b>${summary.count}</b></div><div><span>Total por cobrar</span><b>${formatAmount(summary.totalReceivable)}</b></div><div><span>Clientes con adeudo</span><b>${summary.withDebt}</b></div></div>
<table><thead><tr><th>Cliente</th><th>Contacto</th><th class="n">Ventas</th><th class="n">Facturado</th><th class="n">Saldo (debe)</th></tr></thead><tbody>${clientRows(rows)}</tbody><tfoot><tr><td colspan="3">Total</td><td class="n">${formatAmount(rows.reduce((total, row) => total + row.billed, 0))}</td><td class="n">${formatAmount(summary.totalReceivable)}</td></tr></tfoot></table>
<div class="client-doc-foot"><span>Alsa Medic · Estados de cuenta</span><span>Documento generado desde el sistema</span></div>
</div>`);
}
