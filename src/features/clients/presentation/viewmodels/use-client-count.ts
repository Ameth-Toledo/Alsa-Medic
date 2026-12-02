"use client";

import { useEffect, useState } from "react";
import { subscribeToDataChanges } from "../../../../shared/hooks/data-events";
import { getClientsOverviewUseCase } from "../../di/client-use-cases";

export function useClientCount() {
	const [count, setCount] = useState<number | null>(null);

	useEffect(() => {
		const update = () => {
			try {
				setCount(getClientsOverviewUseCase.execute().summary.withDebt);
			} catch {
				setCount(null);
			}
		};

		update();
		return subscribeToDataChanges(update);
	}, []);

	return count;
}
