"use client";

import { useEffect, useState } from "react";
import { subscribeToDataChanges } from "../../../../shared/hooks/data-events";
import { getSuppliersUseCase } from "../../di/supplier-use-cases";

export function useSupplierCount() {
	const [count, setCount] = useState<number | null>(null);

	useEffect(() => {
		const update = () => {
			try {
				setCount(getSuppliersUseCase.execute().length);
			} catch {
				setCount(null);
			}
		};

		update();
		return subscribeToDataChanges(update);
	}, []);

	return count;
}
