import { ListChecks, TriangleAlert } from "lucide-react";
import { KeyValueList } from "../../../../shared/components/kit/detail";
import type { LegacyImportPreviewProps } from "../models/legacy-import-preview-props";

/** Lo que se va a importar: conteos, limpieza aplicada y avisos para revisar. */
export default function LegacyImportPreview({ fileName, report }: LegacyImportPreviewProps) {
	return (
		<div className="space-y-4">
			<p className="break-all text-xs text-muted-foreground">
				Archivo: <span className="font-medium text-foreground">{fileName}</span>
			</p>

			<div className="rounded-xl border border-border bg-background px-4 py-1">
				<KeyValueList items={report.counts.map((item) => ({ label: item.label, value: String(item.count) }))} />
			</div>

			{report.cleanups.length > 0 && (
				<section aria-labelledby="legacy-cleanups-title" className="space-y-2 rounded-xl border border-border bg-background p-4 text-xs">
					<h3 id="legacy-cleanups-title" className="flex items-center gap-2 font-semibold text-foreground">
						<ListChecks aria-hidden="true" className="size-4" />
						Limpieza aplicada automáticamente
					</h3>
					<ul className="list-disc space-y-1 pl-5 leading-5 text-muted-foreground">
						{report.cleanups.map((item) => (
							<li key={item.label}>
								{item.label}: {item.count}
							</li>
						))}
					</ul>
				</section>
			)}

			{report.warnings.length > 0 && (
				<section
					aria-labelledby="legacy-warnings-title"
					className="space-y-2 rounded-xl bg-amber-500/10 p-4 text-xs text-amber-800 dark:text-amber-300"
				>
					<h3 id="legacy-warnings-title" className="flex items-center gap-2 font-semibold">
						<TriangleAlert aria-hidden="true" className="size-4" />
						Revisa estos avisos
					</h3>
					<ul className="list-disc space-y-1 pl-5 leading-5">
						{report.warnings.map((warning, index) => (
							<li key={`${index}-${warning}`}>{warning}</li>
						))}
					</ul>
				</section>
			)}
		</div>
	);
}
