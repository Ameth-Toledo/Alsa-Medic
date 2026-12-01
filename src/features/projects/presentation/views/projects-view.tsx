"use client";

import { Folder, Package, Plus, SearchX, Users } from "lucide-react";
import { formatAmount } from "../../../../core/lib/format-amount";
import {
	EmptyState,
	ErrorState,
	LoadingState,
} from "../../../../shared/components/kit/data-states";
import SearchField from "../../../../shared/components/kit/search-field";
import SegmentedControl from "../../../../shared/components/kit/segmented-control";
import { buttonStyles } from "../../../../shared/components/kit/styles";
import { SummaryGrid } from "../../../../shared/components/kit/summary-card";
import ViewHeader from "../../../../shared/components/kit/view-header";
import type { ProjectFilters } from "../../domain/models/project-filters";
import { projectStatuses } from "../../domain/models/project-status";
import ProjectModal from "../components/project-modal";
import ProjectsTable from "../components/projects-table";
import { projectKindOptions } from "../models/project-kind-option";
import { useProjectsView } from "../viewmodels/use-projects-view";

export default function ProjectsView() {
	const {
		data,
		error,
		isLoading,
		retry,
		saveProject,
		filters,
		rows,
		modal,
		updateFilters,
		clearFilters,
		openCreate,
		openEdit,
		closeModal,
	} = useProjectsView();

	const newButton = (label: string) => (
		<button type="button" onClick={openCreate} className={buttonStyles.primary}>
			<Plus aria-hidden="true" className="size-4" />
			{label}
		</button>
	);

	const renderContent = () => {
		if (isLoading) return <LoadingState label="Cargando proyectos…" />;
		if (error || !data) {
			return <ErrorState message={error ?? ""} onRetry={retry} />;
		}

		const { summary } = data;
		const { Productos: products, Servicios: services } = summary.byKind;

		return (
			<>
				<SummaryGrid
					cards={[
						{
							label: "Total proyectos",
							value: String(summary.total),
							detail: `${summary.active} activos`,
							Icon: Folder,
						},
						{
							label: "Proyectos de Productos",
							value: String(products.count),
							detail: `Facturado: ${formatAmount(products.billed)}`,
							Icon: Package,
						},
						{
							label: "Proyectos de Servicios",
							value: String(services.count),
							detail: `Facturado: ${formatAmount(services.billed)}`,
							Icon: Users,
						},
					]}
				/>

				<div className="overflow-hidden rounded-xl border border-border bg-background">
					{summary.total === 0 ? (
						<EmptyState
							Icon={Folder}
							message="Aún no hay proyectos"
							actions={newButton("Crear primer proyecto")}
						/>
					) : (
						<>
							<div className="flex flex-wrap items-center gap-3 border-b border-border p-4">
								<SearchField
									value={filters.query}
									onChange={(query) => updateFilters({ query })}
									placeholder="Buscar proyecto o cliente…"
								/>
								<SegmentedControl
									label="Filtrar por tipo"
									options={projectKindOptions}
									value={filters.kind}
									onChange={(kind) => updateFilters({ kind })}
								/>
								<select
									aria-label="Filtrar por estado"
									value={filters.status}
									onChange={(event) =>
										updateFilters({
											status: event.target.value as ProjectFilters["status"],
										})
									}
									className="h-9 rounded-lg border border-border bg-background px-3 text-xs text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
								>
									<option value="">Todos los estados</option>
									{projectStatuses.map((status) => (
										<option key={status}>{status}</option>
									))}
								</select>
							</div>

							{rows.length === 0 ? (
								<EmptyState
									Icon={SearchX}
									message="No hay resultados con esta búsqueda o filtros"
									actions={
										<button
											type="button"
											onClick={clearFilters}
											className={buttonStyles.secondary}
										>
											Limpiar filtros
										</button>
									}
								/>
							) : (
								<ProjectsTable rows={rows} onEdit={openEdit} />
							)}
						</>
					)}
				</div>
			</>
		);
	};

	return (
		<div className="space-y-6">
			<ViewHeader
				title="Proyectos"
				subtitle="Gestiona cada emprendimiento y sus registros"
				actions={newButton("Nuevo proyecto")}
			/>
			{renderContent()}
			{modal && data && (
				<ProjectModal
					project={modal.project}
					projects={data.projects}
					clients={data.clients}
					onClose={closeModal}
					onSave={saveProject}
				/>
			)}
		</div>
	);
}
