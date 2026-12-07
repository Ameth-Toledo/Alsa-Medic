"use client";

import { useEffect, useState } from "react";
import { subscribeToDataChanges } from "../../../../shared/hooks/data-events";
import { getClientsOverviewUseCase } from "../../di/client-use-cases";

export function useClientCount() {
	const [count, setCount] = useState<number | null>(null);

	useEffect(() => {
		let cancelled = false;

		const update = () => {
			getClientsOverviewUseCase
				.execute()
				.then((overview) => {
					if (!cancelled) setCount(overview.summary.withDebt);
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
