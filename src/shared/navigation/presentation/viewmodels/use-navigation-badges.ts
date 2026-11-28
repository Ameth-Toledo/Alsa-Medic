"use client";

import { useSupplierCount } from "../../../../features/suppliers/presentation/viewmodels/use-supplier-count";

/** Contadores del menú lateral, por ruta. */
export function useNavigationBadges(): Record<string, number | undefined> {
	const suppliers = useSupplierCount();

	return { "/proveedores": suppliers ?? undefined };
}
