import type { ReportPrintLetterheadProps } from "../models/report-print-letterhead-props";

/** Pie que solo se ve al imprimir o guardar el reporte como PDF. */
export default function ReportPrintFooter({
	businessName,
	generatedOn,
}: ReportPrintLetterheadProps) {
	return (
		<div className="mt-6 hidden break-inside-avoid print:block">
			<p className="pb-2 text-center text-xs font-bold text-[#1768b5]">
				Gracias por su preferencia
			</p>
			<div className="flex justify-between gap-3 border-t-2 border-[#12a79d] pt-2 text-[10px] text-[#8a909c]">
				<span>{businessName} · Reporte financiero</span>
				<span>Generado el {generatedOn}</span>
			</div>
		</div>
	);
}
