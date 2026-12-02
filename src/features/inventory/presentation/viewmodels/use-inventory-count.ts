"use client";

import { useEffect, useState } from "react";
import { subscribeToDataChanges } from "../../../../shared/hooks/data-events";
import { getInventoryOverviewUseCase } from "../../di/inventory-use-cases";

export function useInventoryCount() {
	const [count, setCount] = useState<number | null>(null);

	useEffect(() => {
		const update = () => {
			try {
				setCount(getInventoryOverviewUseCase.execute().summary.lowStock);
			} catch {
				setCount(null);
			}
		};

		update();
		return subscribeToDataChanges(update);
	}, []);

	return count;
}
