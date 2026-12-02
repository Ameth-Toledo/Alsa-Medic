"use client";

import { useMemo, useState } from "react";
import { getAxisTicks, getMonthLabel } from "../../../../core/lib/chart-axis";
import { useLocalData } from "../../../../shared/hooks/use-local-data";
import {
	getBankOverviewUseCase,
	getInventoryCostUseCase,
} from "../../di/bank-use-cases";
import type { CashFlowPoint } from "../models/cash-flow-point";
import { getSparklineBars } from "../sparkline-bars";

function loadBank() {
	return {
		...getBankOverviewUseCase.execute(new Date()),
		inventoryCost: getInventoryCostUseCase.execute(),
	};
}

/** Estado de la pantalla: datos, gráfica lista para pintar y modal. */
export function useBankView() {
	const { data, error, isLoading, reload, retry } = useLocalData(
		loadBank,
		"No se pudo cargar Bancos.",
	);
	const [modalType, setModalType] = useState<"Ingreso" | "Egreso" | null>(null);

	const chart = useMemo(() => {
		const flow = data?.cashFlow ?? [];
		const points: CashFlowPoint[] = flow.map((item) => ({
			...item,
			month: getMonthLabel(item.key),
		}));
		const max = Math.max(0, ...flow.flatMap((item) => [item.income, item.expense]));

		return { points, ticks: getAxisTicks(max) };
	}, [data]);

	const trend = useMemo(
		() => ({
			bars: getSparklineBars(data?.trend.series ?? []),
			monthLabel: getMonthLabel(data?.cashFlow[data.cashFlow.length - 1]?.key ?? ""),
		}),
		[data],
	);

	return {
		data,
		error,
		isLoading,
		retry,
		reload,
		chart,
		trend,
		modalType,
		openModal: setModalType,
		closeModal: () => setModalType(null),
	};
}
