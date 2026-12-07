"use client";

import { useEffect } from "react";
import { subscribeToDataChanges } from "../../../../shared/hooks/data-events";
import { loadSettings } from "./use-settings";

/** Mantiene al día los datos de la empresa que usan los documentos impresos, sin abrir Configuración. */
export function useDocumentBrandSync() {
	useEffect(() => {
		const sync = () => {
			void loadSettings().catch(() => undefined);
		};

		sync();
		return subscribeToDataChanges(sync);
	}, []);
}
