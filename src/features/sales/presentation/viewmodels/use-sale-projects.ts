"use client";

import { useEffect, useState } from "react";
import { getSaleFormOptionsUseCase } from "../../di/sale-form-options-use-cases";
import type { SaleProject } from "../../domain/models/sale-project";

/** Proyectos que se pueden elegir al registrar un abono; se piden al abrir el formulario. */
export function useSaleProjects(open: boolean) {
	const [projects, setProjects] = useState<SaleProject[]>([]);

	useEffect(() => {
		if (!open) return;

		let cancelled = false;
		getSaleFormOptionsUseCase
			.getProjects()
			.then((loaded) => {
				if (!cancelled) setProjects(loaded);
			})
			.catch(() => {
				if (!cancelled) setProjects([]);
			});

		return () => {
			cancelled = true;
		};
	}, [open]);

	return projects;
}
