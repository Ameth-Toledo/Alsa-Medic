"use client";

import { Download, Printer } from "lucide-react";
import { toIsoDate } from "../../../../core/lib/format-date";
import { formatFullDate } from "../../../../core/lib/format-full-date";
import {
	ErrorState,
	LoadingState,
} from "../../../../shared/components/kit/data-states";
import { buttonStyles } from "../../../../shared/components/kit/styles";
import ViewHeader from "../../../../shared/components/kit/view-header";
import ReportPrintFooter from "../components/report-print-footer";
import ReportPrintLetterhead from "../components/report-print-letterhead";
import CategoryBreakdownCard from "../components/category-breakdown-card";
import FinancialPositionSection from "../components/financial-position-section";
import IncomeStatementSection from "../components/income-statement-section";
import MonthlyFlowSection from "../components/monthly-flow-section";
import ProjectPerformanceTable from "../components/project-performance-table";
import { buildReportsCsv } from "../lib/build-reports-csv";
import { downloadReportsCsv } from "../lib/download-reports-csv";
import { useReports } from "../viewmodels/use-reports";

export default function ReportsView() {
	const { data, error, isLoading, retry } = useReports();
	const businessName = data?.businessName ?? "Alsa Medic";
	const generatedOn = formatFullDate(new Date());

	const exportCsv = () => {
		if (!data) return;

		downloadReportsCsv(
			buildReportsCsv(data),
			`reporte-${toIsoDate(new Date())}.csv`,
		);
	};

	const printReport = () => {
		// El navegador usa el título de la página como nombre sugerido del PDF.
		const previousTitle = document.title;
		document.title = `Reporte financiero - ${businessName}`;
		window.addEventListener("afterprint", () => (document.title = previousTitle), { once: true });
		window.print();
	};

	return (
		<div className="space-y-6">
			{data && <ReportPrintLetterhead businessName={businessName} generatedOn={generatedOn} />}
			<div className="print:hidden">
				<ViewHeader
					title="Reportes"
					subtitle={`Análisis financiero de ${data?.businessName ?? "tu negocio"}`}
					actions={
						<div className="flex flex-wrap gap-2 print:hidden">
							<button
								type="button"
								onClick={exportCsv}
								disabled={!data}
								className={buttonStyles.primary}
							>
								<Download aria-hidden="true" className="size-4" />
								Exportar CSV
							</button>
							<button
								type="button"
								onClick={printReport}
								className={buttonStyles.secondary}
							>
								<Printer aria-hidden="true" className="size-4" />
								Imprimir / PDF
							</button>
						</div>
					}
				/>
			</div>

			{isLoading ? (
				<LoadingState label="Cargando reportes…" />
			) : error || !data ? (
				<ErrorState message={error ?? ""} onRetry={retry} />
			) : (
				<div className="space-y-4">
					<IncomeStatementSection statement={data.incomeStatement} />
					<FinancialPositionSection position={data.financialPosition} />

					<div className="grid gap-4 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
						<MonthlyFlowSection
							flow={data.monthlyFlow}
							ticks={data.flowTicks}
						/>
						<div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
							<CategoryBreakdownCard
								title="Ingresos por categoría"
								items={data.incomeCategories}
								tone="income"
							/>
							<CategoryBreakdownCard
								title="Egresos por categoría"
								items={data.expenseCategories}
								tone="expense"
							/>
						</div>
					</div>

					<ProjectPerformanceTable rows={data.projectPerformance} />
					<ReportPrintFooter businessName={businessName} generatedOn={generatedOn} />
				</div>
			)}
		</div>
	);
}
