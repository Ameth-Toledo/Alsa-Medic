import { useLocalData } from "../../../../shared/hooks/use-local-data";
import { getReportsOverviewUseCase } from "../../di/report-use-cases";

function loadReports() {
	return getReportsOverviewUseCase.execute(new Date());
}

export function useReports() {
	return useLocalData(
		loadReports,
		"No se pudieron cargar los reportes.",
	);
}
