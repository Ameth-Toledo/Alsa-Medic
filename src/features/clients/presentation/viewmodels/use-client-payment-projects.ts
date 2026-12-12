"use client";

import { useEffect, useState } from "react";
import { getClientPaymentProjectsUseCase } from "../../di/client-use-cases";
import type { ClientPaymentProject } from "../../domain/models/client-payment-project";

/** Proyectos que se pueden elegir al registrar un abono; se piden al abrir el formulario. */
export function useClientPaymentProjects(open: boolean) {
	const [projects, setProjects] = useState<ClientPaymentProject[]>([]);

	useEffect(() => {
		if (!open) return;

		let cancelled = false;
		getClientPaymentProjectsUseCase
			.execute()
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
