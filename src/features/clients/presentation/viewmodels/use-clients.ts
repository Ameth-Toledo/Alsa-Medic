"use client";

import { notifyDataChanged } from "../../../../shared/hooks/data-events";
import { useLocalData } from "../../../../shared/hooks/use-local-data";
import {
	getClientsOverviewUseCase,
	saveClientUseCase,
} from "../../di/client-use-cases";
import type { Client } from "../../domain/models/client";
import type { ClientForm } from "../../domain/models/client-form";

function loadClients() {
	return getClientsOverviewUseCase.execute();
}

/** Datos de Clientes: carga y guardado. */
export function useClients() {
	const { data, error, isLoading, reload, retry } = useLocalData(
		loadClients,
		"No se pudieron cargar los clientes.",
	);

	const saveClient = (form: ClientForm, current?: Client) => {
		saveClientUseCase.execute(form, current);
		reload();
		notifyDataChanged();
	};

	return { data, error, isLoading, retry, saveClient };
}
