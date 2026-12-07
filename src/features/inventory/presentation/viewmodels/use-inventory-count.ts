"use client";

import { useEffect, useState } from "react";
import { subscribeToDataChanges } from "../../../../shared/hooks/data-events";
import { getInventoryOverviewUseCase } from "../../di/inventory-use-cases";

export function useInventoryCount() {
	const [count, setCount] = useState<number | null>(null);

	useEffect(() => {
		let cancelled = false;

		const update = () => {
			getInventoryOverviewUseCase
				.execute()
				.then((overview) => {
					if (!cancelled) setCount(overview.summary.lowStock);
				})
				.catch(() => {
					if (!cancelled) setCount(null);
				});
		};

		update();
		const unsubscribe = subscribeToDataChanges(update);

		return () => {
			cancelled = true;
			unsubscribe();
		};
	}, []);

	return count;
}
