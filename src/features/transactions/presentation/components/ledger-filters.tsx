import DownloadButton from "../../../../shared/components/kit/download-button";
import SegmentedControl from "../../../../shared/components/kit/segmented-control";
import { linkStyles } from "../../../../shared/components/kit/styles";
import { ledgerPeriodOptions, ledgerTypeOptions } from "../models/ledger-filter-options";
import type { LedgerFiltersProps } from "../models/ledger-filters-props";

const selectStyles =
	"h-9 min-w-40 max-w-full flex-1 rounded-lg border border-border bg-background px-3 text-xs text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring sm:flex-none";

export default function LedgerFilters({
	filters,
	categories,
	projects,
	hasFilters,
	canExport,
	onChange,
	onClear,
	onExport,
}: LedgerFiltersProps) {
	return (
		<div className="flex flex-wrap items-center gap-3 border-b border-border p-4">
			<SegmentedControl
				label="Filtrar por tipo"
				options={ledgerTypeOptions}
				value={filters.type}
				onChange={(type) => onChange({ type, category: "" })}
			/>
			<SegmentedControl
				label="Filtrar por periodo"
				options={ledgerPeriodOptions}
				value={filters.period}
				onChange={(period) => onChange({ period })}
			/>
			<select
				aria-label="Filtrar por categoría"
				value={filters.category}
				onChange={(event) => onChange({ category: event.target.value })}
				className={selectStyles}
			>
				<option value="">Todas las categorías</option>
				{categories.map((category) => (
					<option key={category}>{category}</option>
				))}
			</select>
			<select
				aria-label="Filtrar por proyecto"
				value={filters.projectId}
				onChange={(event) => onChange({ projectId: event.target.value })}
				className={`${selectStyles} sm:max-w-48`}
			>
				<option value="">Todos los proyectos</option>
				{projects.map((project) => (
					<option key={project.id} value={project.id}>
						{project.name}
					</option>
				))}
			</select>
			{hasFilters && (
				<button type="button" onClick={onClear} className={linkStyles}>
					✕ Limpiar filtros
				</button>
			)}
			<div className="ml-auto">
				{/* La clave reinicia el botón cuando cambian los filtros. */}
				<DownloadButton
					key={JSON.stringify(filters)}
					label="CSV"
					description="Descargar en CSV los movimientos del filtro actual"
					disabled={!canExport}
					onDownload={onExport}
				/>
			</div>
		</div>
	);
}
