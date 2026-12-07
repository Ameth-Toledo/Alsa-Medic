"use client";

import { useEffect, useState } from "react";
import { subscribeToDataChanges } from "../../../../shared/hooks/data-events";
import { getSuppliersUseCase } from "../../di/supplier-use-cases";

export function useSupplierCount() {
	const [count, setCount] = useState<number | null>(null);

	useEffect(() => {
		let cancelled = false;

		const update = () => {
			getSuppliersUseCase
				.execute()
				.then((suppliers) => {
					if (!cancelled) setCount(suppliers.length);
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
