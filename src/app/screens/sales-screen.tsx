"use client";

import { useEffect, useState } from "react";
import { getProjectsUseCase } from "../../features/projects/di/project-use-cases";
import type { SaleProject } from "../../features/sales/domain/models/sale-project";
import SalesView from "../../features/sales/presentation/views/sales-view";

export default function SalesScreen() {
	const [projects, setProjects] = useState<SaleProject[]>();

	useEffect(() => {
		setProjects(getProjectsUseCase.execute().map(({ id, name }) => ({ id, name })));
	}, []);

	return <SalesView projects={projects} />;
}
