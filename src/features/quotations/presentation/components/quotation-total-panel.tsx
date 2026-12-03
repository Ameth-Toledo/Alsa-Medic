import { CircleCheck, FileDown } from "lucide-react";
import { formatAmount } from "../../../../core/lib/format-amount";
import { SelectField } from "../../../../shared/components/kit/form-field";
import { buttonStyles, linkStyles } from "../../../../shared/components/kit/styles";
import type { QuotationStatus } from "../../domain/models/quotation-status";
import type { QuotationTotalPanelProps } from "../models/quotation-total-panel-props";

export default function QuotationTotalPanel({
	total,
	status,
	statusOptions,
	isConverted,
	saleFolio,
	saleHref,
	onPrint,
	onStatusChange,
}: QuotationTotalPanelProps) {
	return (
		<section
			aria-label="Total y estado"
			className="space-y-4 rounded-xl border border-border bg-background p-5"
		>
			<div>
				<p className="text-xs text-muted-foreground">Total cotizado</p>
				<p className="mt-1 break-words text-2xl font-semibold tabular-nums text-foreground">
					{formatAmount(total)}
				</p>
			</div>
			<button type="button" onClick={onPrint} className={`${buttonStyles.primary} w-full`}>
				<FileDown aria-hidden="true" className="size-4" />
				Generar PDF para el cliente
			</button>
			<SelectField
				label="Cambiar estado"
				value={status}
				onChange={(event) => onStatusChange(event.target.value as QuotationStatus)}
			>
				{statusOptions.map((option) => (
					<option key={option} value={option}>
						{option}
					</option>
				))}
			</SelectField>
			{isConverted && (
				<p
					role="status"
					className="flex items-start gap-2 rounded-lg bg-emerald-500/10 p-3 text-xs text-emerald-800 dark:text-emerald-300"
				>
					<CircleCheck aria-hidden="true" className="mt-px size-4 shrink-0" />
					<span>
						{saleFolio && saleHref ? (
							<>
								Convertida en la venta{" "}
								<a href={saleHref} className={`${linkStyles} font-semibold`}>
									{saleFolio}
								</a>
								.
							</>
						) : (
							"Convertida en venta."
						)}
					</span>
				</p>
			)}
		</section>
	);
}
