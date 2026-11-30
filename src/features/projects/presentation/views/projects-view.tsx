"use client";

import { Folder, Package, Plus, SearchX, Users } from "lucide-react";
import { useState } from "react";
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
import type { Project } from "../../domain/models/project";
import type { ProjectFilters } from "../../domain/models/project-filters";
import type { ProjectKind } from "../../domain/models/project-kind";
import { projectStatuses } from "../../domain/models/project-status";
import {
	filterProjects,
	getProjectSales,
	getSalesTotals,
} from "../../domain/project-rules";
import ProjectModal from "../components/project-modal";
import ProjectsTable from "../components/projects-table";
import { useProjects } from "../viewmodels/use-projects";

const emptyFilters: ProjectFilters = { query: "", kind: "Todos", status: "" };

const kindOptions: { value: ProjectFilters["kind"]; label: string }[] = [
	{ value: "Todos", label: "Todos" },
	{ value: "Productos", label: "Productos" },
	{ value: "Servicios", label: "Servicios" },
];

export default function ProjectsView() {
	const { data, error, isLoading, retry, saveProject } = useProjects();
	const [filters, setFilters] = useState(emptyFilters);
	const [modal, setModal] = useState<{ project?: Project } | null>(null);

	const updateFilters = (patch: Partial<ProjectFilters>) => {
		setFilters((current) => ({ ...current, ...patch }));
	};

	const newButton = (label: string) => (
		<button type="button" onClick={() => setModal({})} className={buttonStyles.primary}>
			<Plus aria-hidden="true" className="size-4" />
			{label}
		</button>
	);

	const renderContent = () => {
		if (isLoading) return <LoadingState label="Cargando proyectos…" />;
		if (error || !data) {
			return <ErrorState message={error ?? ""} onRetry={retry} />;
		}

		const { projects, sales } = data;
		const filtered = filterProjects(projects, filters);
		const billedBy = (kind: ProjectKind) =>
			projects
				.filter((project) => project.kind === kind)
				.reduce(
					(sum, project) =>
						sum + getSalesTotals(getProjectSales(project, sales)).billed,
					0,
				);
		const countBy = (kind: ProjectKind) =>
			String(projects.filter((project) => project.kind === kind).length);

		return (
			<>
				<SummaryGrid
					cards={[
						{
							label: "Total proyectos",
							value: String(projects.length),
							detail: `${projects.filter((project) => project.status === "Activo").length} activos`,
							Icon: Folder,
						},
						{
							label: "Proyectos de Productos",
							value: countBy("Productos"),
							detail: `Facturado: ${formatAmount(billedBy("Productos"))}`,
							Icon: Package,
						},
						{
							label: "Proyectos de Servicios",
							value: countBy("Servicios"),
							detail: `Facturado: ${formatAmount(billedBy("Servicios"))}`,
							Icon: Users,
						},
					]}
				/>

				<div className="overflow-hidden rounded-xl border border-border bg-background">
					{projects.length === 0 ? (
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
									options={kindOptions}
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

							{filtered.length === 0 ? (
								<EmptyState
									Icon={SearchX}
									message="No hay resultados con esta búsqueda o filtros"
									actions={
										<button
											type="button"
											onClick={() => setFilters(emptyFilters)}
											className={buttonStyles.secondary}
										>
											Limpiar filtros
										</button>
									}
								/>
							) : (
								<ProjectsTable
									projects={filtered}
									sales={sales}
									onEdit={(project) => setModal({ project })}
								/>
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
					onClose={() => setModal(null)}
					onSave={saveProject}
				/>
			)}
		</div>
	);
}
