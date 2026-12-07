import { useRemoteData } from "../../../../shared/hooks/use-remote-data";
import { getReportsOverviewUseCase } from "../../di/report-use-cases";

function loadReports() {
	return getReportsOverviewUseCase.execute(new Date());
}

export function useReports() {
	return useRemoteData(
		loadReports,
		"No se pudieron cargar los reportes.",
	);
}
