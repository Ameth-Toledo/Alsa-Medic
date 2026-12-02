"use client";

import {
	FileDown,
	HandCoins,
	Info,
	Landmark,
	ReceiptText,
	ShieldCheck,
} from "lucide-react";
import { formatAmount } from "../../../../core/lib/format-amount";
import {
	EmptyState,
	ErrorState,
	LoadingState,
} from "../../../../shared/components/kit/data-states";
import SegmentedControl from "../../../../shared/components/kit/segmented-control";
import { buttonStyles } from "../../../../shared/components/kit/styles";
import { SummaryGrid } from "../../../../shared/components/kit/summary-card";
import ViewHeader from "../../../../shared/components/kit/view-header";
import TaxesTable from "../components/taxes-table";
import { taxPeriodOptions } from "../models/tax-period-option";
import { useTaxes } from "../viewmodels/use-taxes";

export default function TaxesView() {
	const {
		period,
		setPeriod,
		purchases,
		totals,
		error,
		isLoading,
		retry,
		exportCsv,
	} = useTaxes();

	const renderContent = () => {
		if (isLoading) return <LoadingState label="Cargando impuestos…" />;
		if (error || !totals) {
			return <ErrorState message={error ?? ""} onRetry={retry} />;
		}

		return (
			<>
				<SummaryGrid
					cards={[
						{
							label: "IVA acreditable",
							value: formatAmount(totals.iva),
							detail: "IVA trasladado en compras",
							Icon: ReceiptText,
							tone: "positive",
						},
						{
							label: "Retención IVA por enterar",
							value: formatAmount(totals.ivaWithheld),
							detail: "IVA retenido a proveedores",
							Icon: Landmark,
							tone: "negative",
						},
						{
							label: "Retención ISR por enterar",
							value: formatAmount(totals.isrWithheld),
							detail: "ISR retenido a proveedores",
							Icon: ShieldCheck,
							tone: "negative",
						},
						{
							label: "Total retenciones",
							value: formatAmount(totals.totalWithheld),
							detail: "IVA + ISR retenido",
							Icon: HandCoins,
							tone: "negative",
						},
					]}
				/>

				<div className="rounded-xl border border-border bg-background p-4">
					<div className="flex flex-wrap items-center justify-between gap-3">
						<SegmentedControl
							label="Periodo"
							options={taxPeriodOptions}
							value={period}
							onChange={setPeriod}
						/>
						<div className="rounded-lg bg-muted px-4 py-2 text-xs text-muted-foreground">
							Base gravable (subtotal):{" "}
							<span className="text-sm font-semibold text-foreground">
								{formatAmount(totals.subtotal)}
							</span>
						</div>
					</div>
					<div className="mt-3 flex items-start gap-2 rounded-lg border border-border bg-muted/40 px-3 py-2.5 text-xs text-muted-foreground">
						<Info aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" />
						<p>
							Las compras sin IVA ni retenciones no se incluyen en esta vista.
						</p>
					</div>
				</div>

				<div className="overflow-hidden rounded-xl border border-border bg-background">
					{purchases.length === 0 ? (
						<EmptyState
							Icon={ReceiptText}
							message="Sin impuestos en este periodo"
							description="No hay compras con IVA o retenciones en el periodo seleccionado."
							actions={
								<a href="/proveedores" className={buttonStyles.secondary}>
									Ir a Proveedores
								</a>
							}
						/>
					) : (
						<TaxesTable purchases={purchases} totals={totals} />
					)}
				</div>
			</>
		);
	};

	return (
		<div className="space-y-6">
			<ViewHeader
				title="Impuestos"
				subtitle="IVA acreditable y retenciones de compras a proveedores"
				actions={
					<button
						type="button"
						onClick={exportCsv}
						disabled={!totals || purchases.length === 0}
						className={buttonStyles.secondary}
					>
						<FileDown aria-hidden="true" className="size-4" />
						Exportar CSV
					</button>
				}
			/>
			{renderContent()}
		</div>
	);
}
