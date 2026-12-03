import type { ReportPrintLetterheadProps } from "../models/report-print-letterhead-props";

/** Membrete que solo se ve al imprimir o guardar el reporte como PDF. */
export default function ReportPrintLetterhead({
	businessName,
	generatedOn,
}: ReportPrintLetterheadProps) {
	return (
		<div className="hidden break-inside-avoid print:block">
			<div
				className="h-2 rounded-full bg-gradient-to-r from-[#1768b5] to-[#12a79d]"
				style={{ printColorAdjust: "exact", WebkitPrintColorAdjust: "exact" }}
			/>
			<div className="flex items-center justify-between gap-6 border-b border-[#e4e9f0] py-4">
				<div className="flex items-center gap-4">
					<img src="/assets/logo.png" alt={businessName} className="size-[72px] object-contain" />
					<div>
						<p className="text-2xl font-extrabold leading-tight text-[#1768b5]">
							{businessName}
						</p>
						<p className="mt-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#12a79d]">
							Soluciones médicas confiables
						</p>
					</div>
				</div>
				<div className="text-right">
					<span
						className="inline-block rounded-full bg-gradient-to-r from-[#1768b5] to-[#12a79d] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white"
						style={{ printColorAdjust: "exact", WebkitPrintColorAdjust: "exact" }}
					>
						Análisis financiero
					</span>
					<p className="mt-2 text-2xl font-extrabold leading-tight text-[#17202f]">
						Reporte financiero
					</p>
					<p className="mt-1 text-[11px] text-[#667085]">Generado el {generatedOn}</p>
				</div>
			</div>
		</div>
	);
}
