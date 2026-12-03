export const PRINT_ROOT_ID = "pd-print-root";
export const PRINT_BODY_CLASS = "pd-printing";

/**
 * Estilos de todos los documentos. Los colores salen del logo: azul y verde azulado.
 * `pd` = print document.
 */
export const documentStyles = `
#${PRINT_ROOT_ID}{display:none}
.pd{--blue:#1768b5;--teal:#12a79d;--ink:#17202f;--muted:#667085;--line:#e4e9f0;--soft:#f3f8fc;--alert:#b3261e;position:relative;overflow:hidden;display:flex;flex-direction:column;min-height:262mm;box-sizing:border-box;padding:0 14mm 10mm;background:#fff;color:var(--ink);font-family:Arial,Helvetica,sans-serif;font-size:12.5px;line-height:1.45}
.pd *{-webkit-print-color-adjust:exact;print-color-adjust:exact;box-sizing:border-box}
.pd>*{position:relative}
.pd .pd-watermark{position:absolute;left:50%;top:52%;width:125mm;height:125mm;object-fit:contain;transform:translate(-50%,-50%);opacity:.045;pointer-events:none}
.pd .pd-bar{height:7px;margin:0 -14mm 12mm;background:linear-gradient(90deg,var(--blue),var(--teal))}
.pd-head{display:flex;justify-content:space-between;align-items:flex-start;gap:24px;padding-bottom:14px;margin-bottom:18px;border-bottom:1px solid var(--line)}
.pd-brand{display:flex;align-items:center;gap:14px}
.pd-logo{width:74px;height:74px;object-fit:contain;display:block}
.pd-brand b{display:block;font-size:25px;font-weight:800;letter-spacing:.2px;line-height:1.1;color:var(--blue)}
.pd-brand span{display:block;margin-top:3px;font-size:11px;text-transform:uppercase;letter-spacing:.12em;color:var(--teal);font-weight:700}
.pd-brand small{display:block;margin-top:5px;font-size:10.5px;color:var(--muted);max-width:92mm}
.pd-title{text-align:right}
.pd-title em{display:inline-block;font-style:normal;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#fff;background:linear-gradient(90deg,var(--blue),var(--teal));padding:4px 11px;border-radius:99px}
.pd-title h1{margin:7px 0 0;font-size:24px;line-height:1.15;font-weight:800;color:var(--ink);letter-spacing:.2px}
.pd-title .pd-code{margin-top:3px;font-size:15px;font-weight:800;color:var(--blue)}
.pd-title small{display:block;margin-top:3px;font-size:11px;color:var(--muted)}
.pd-stats{display:flex;gap:10px;margin-bottom:16px}
.pd-stat{flex:1;background:var(--soft);border:1px solid #dbe8f6;border-left:4px solid var(--teal);border-radius:10px;padding:10px 12px}
.pd-stat span{display:block;font-size:9.5px;text-transform:uppercase;letter-spacing:.07em;color:var(--muted)}
.pd-stat b{display:block;margin-top:4px;font-size:18px;color:var(--ink)}
.pd-stat b.alert{color:var(--alert)}
.pd-info{display:flex;gap:14px;margin-bottom:16px}
.pd-box{flex:1;background:var(--soft);border:1px solid #dbe8f6;border-radius:12px;padding:12px 16px}
.pd-box h4{margin:0 0 8px;font-size:10.5px;letter-spacing:.1em;text-transform:uppercase;color:var(--blue);font-weight:800}
.pd-box p{margin:3px 0;font-size:12.5px}
.pd-box .name{font-size:16px;font-weight:700}
.pd-label{margin:14px 0 7px;font-size:10.5px;letter-spacing:.1em;text-transform:uppercase;color:var(--blue);font-weight:800;display:flex;align-items:center;gap:8px}
.pd-label:after{content:"";flex:1;height:1px;background:var(--line)}
.pd-table{width:100%;border-collapse:collapse;font-size:12px}
.pd-table thead th{background:linear-gradient(90deg,var(--blue),#1384ad);color:#fff;text-align:left;padding:9px 11px;font-size:10px;letter-spacing:.06em;text-transform:uppercase;font-weight:700}
.pd-table thead th:first-child{border-top-left-radius:8px}
.pd-table thead th:last-child{border-top-right-radius:8px}
.pd-table thead th.n{text-align:right}
.pd-table tbody td{padding:8px 11px;border-bottom:1px solid var(--line)}
.pd-table tbody tr:nth-child(even){background:#f8fbfd}
.pd-table td.n{text-align:right;font-variant-numeric:tabular-nums}
.pd-table td.name,.pd-table td.desc{font-weight:700}
.pd-table td.alert{font-weight:700;color:var(--alert)}
.pd-table tr{break-inside:avoid}
.pd-table tfoot td{padding:9px 11px;font-weight:800;background:var(--soft);border-top:2px solid var(--teal)}
.pd-table tfoot td.n{text-align:right}
.pd-table .sub{display:block;font-weight:400;color:var(--muted);font-size:11px}
.pd-totals{display:flex;justify-content:flex-end;margin-top:16px;break-inside:avoid}
.pd-totbox{width:300px;max-width:62%}
.pd-totbox .row{display:flex;justify-content:space-between;padding:6px 8px;font-size:13px}
.pd-totbox .row.grand{margin-top:6px;padding:11px 14px;border-radius:10px;background:linear-gradient(90deg,var(--blue),var(--teal));color:#fff;font-size:17px;font-weight:800}
.pd-notes{margin-top:14px;padding:10px 14px;border-left:4px solid var(--teal);background:var(--soft);border-radius:0 8px 8px 0;font-size:12px;color:#344054}
.pd-legal{margin-top:12px;font-size:10.5px;color:var(--muted)}
.pd-spacer{flex:1 1 auto;min-height:14px}
.pd-foot{margin-top:16px;break-inside:avoid}
.pd-thanks{text-align:center;font-size:12px;font-weight:700;color:var(--blue);padding-bottom:9px}
.pd-foot-row{display:flex;justify-content:space-between;gap:12px;padding-top:9px;border-top:2px solid;border-image:linear-gradient(90deg,var(--blue),var(--teal)) 1;font-size:10px;color:#8a909c}
.pd-letterhead{display:none}
@media print{
 @page{size:letter;margin:0}
 body.${PRINT_BODY_CLASS}{background:#fff!important}
 body.${PRINT_BODY_CLASS} > *:not(#${PRINT_ROOT_ID}){display:none!important}
 body.${PRINT_BODY_CLASS} #${PRINT_ROOT_ID}{display:block!important}
}
`;
