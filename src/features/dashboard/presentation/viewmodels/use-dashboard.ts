"use client";

import { useRemoteData } from "../../../../shared/hooks/use-remote-data";
import { getDashboardUseCase } from "../../di/dashboard-use-cases";

function loadDashboard() {
	return getDashboardUseCase.execute(new Date());
}

export function useDashboard() {
	return useRemoteData(loadDashboard, "No se pudo cargar el tablero.");
}
